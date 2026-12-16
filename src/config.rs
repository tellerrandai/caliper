use crate::{
    model::{Agent, Budget, Provider, Roles},
    store::{Store, global_home, save},
};
use anyhow::{Context, Result, bail, ensure};
use serde::{Deserialize, Serialize};
use std::{
    fs,
    io::ErrorKind,
    path::{Path, PathBuf},
};

pub const CONFIG_FILE: &str = "config.toml";
pub const INSTRUCTIONS_FILE: &str = "instructions.md";
pub const MAX_CONFIG_BYTES: usize = 64 * 1024;
pub const MAX_INSTRUCTIONS_BYTES: usize = 64 * 1024;

#[derive(Debug, Clone, Copy, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "lowercase")]
pub enum Scope {
    #[default]
    Global,
    Project,
    Loop,
}

impl Scope {
    pub fn label(self) -> &'static str {
        match self {
            Self::Global => "Global",
            Self::Project => "Project",
            Self::Loop => "Loop",
        }
    }
}

#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(default, deny_unknown_fields)]
pub struct AgentPatch {
    #[serde(skip_serializing_if = "Option::is_none")]
    pub provider: Option<Provider>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub model: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub effort: Option<String>,
}

impl AgentPatch {
    pub fn is_empty(&self) -> bool {
        self.provider.is_none() && self.model.is_none() && self.effort.is_none()
    }

    pub fn validate(&self) -> Result<()> {
        validate_opt_token("model", self.model.as_deref())?;
        validate_opt_token("effort", self.effort.as_deref())?;
        Ok(())
    }
}

#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(default, deny_unknown_fields)]
pub struct RoleOverrides {
    #[serde(skip_serializing_if = "Option::is_none")]
    pub orchestrator: Option<AgentPatch>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub experiment: Option<AgentPatch>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub verification: Option<AgentPatch>,
}

impl RoleOverrides {
    pub fn is_empty(&self) -> bool {
        self.orchestrator.as_ref().is_none_or(AgentPatch::is_empty)
            && self.experiment.as_ref().is_none_or(AgentPatch::is_empty)
            && self.verification.as_ref().is_none_or(AgentPatch::is_empty)
    }

    pub fn validate(&self) -> Result<()> {
        for (name, patch) in [
            ("orchestrator", self.orchestrator.as_ref()),
            ("experiment", self.experiment.as_ref()),
            ("verification", self.verification.as_ref()),
        ] {
            if let Some(patch) = patch {
                patch
                    .validate()
                    .with_context(|| format!("Invalid roles.{name} config"))?;
            }
        }
        Ok(())
    }
}

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
#[serde(default, deny_unknown_fields)]
pub struct BudgetOverrides {
    #[serde(skip_serializing_if = "Option::is_none")]
    pub experiments: Option<usize>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub seconds: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub step_seconds: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub explore: Option<usize>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub reflect_after: Option<usize>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub reflections: Option<usize>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub disk_mb: Option<u64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub cost_usd: Option<f64>,
}

impl BudgetOverrides {
    pub fn is_empty(&self) -> bool {
        self.experiments.is_none()
            && self.seconds.is_none()
            && self.step_seconds.is_none()
            && self.explore.is_none()
            && self.reflect_after.is_none()
            && self.reflections.is_none()
            && self.disk_mb.is_none()
            && self.cost_usd.is_none()
    }

    pub fn validate(&self) -> Result<()> {
        ensure!(
            self.experiments.is_none_or(|value| value > 0)
                && self.seconds.is_none_or(|value| value > 0)
                && self.step_seconds.is_none_or(|value| value > 0)
                && self.reflect_after.is_none_or(|value| value > 0)
                && self.disk_mb.is_none_or(|value| value > 0)
                && self
                    .cost_usd
                    .is_none_or(|cost| cost.is_finite() && cost > 0.),
            "Invalid budget"
        );
        Ok(())
    }

    pub fn apply_to(&self, budget: &mut Budget) {
        if let Some(value) = self.experiments {
            budget.experiments = value;
        }
        if let Some(value) = self.seconds {
            budget.seconds = value;
        }
        if let Some(value) = self.step_seconds {
            budget.step_seconds = value;
        }
        if let Some(value) = self.explore {
            budget.explore = value;
        }
        if let Some(value) = self.reflect_after {
            budget.reflect_after = value;
        }
        if let Some(value) = self.reflections {
            budget.reflections = value;
        }
        if let Some(value) = self.disk_mb {
            budget.disk_mb = value;
        }
        if let Some(value) = self.cost_usd {
            budget.cost_usd = Some(value);
        }
    }
}

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
#[serde(default, deny_unknown_fields)]
pub struct ConfigFile {
    #[serde(skip_serializing_if = "Option::is_none")]
    pub provider: Option<Provider>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub model: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub effort: Option<String>,
    #[serde(
        default,
        alias = "agents",
        skip_serializing_if = "RoleOverrides::is_empty"
    )]
    pub roles: RoleOverrides,
    #[serde(default, skip_serializing_if = "BudgetOverrides::is_empty")]
    pub budget: BudgetOverrides,
}

impl ConfigFile {
    pub fn is_empty(&self) -> bool {
        self.provider.is_none()
            && self.model.is_none()
            && self.effort.is_none()
            && self.roles.is_empty()
            && self.budget.is_empty()
    }

    pub fn validate(&self) -> Result<()> {
        validate_opt_token("model", self.model.as_deref())?;
        validate_opt_token("effort", self.effort.as_deref())?;
        self.roles.validate()?;
        self.budget.validate()?;
        Ok(())
    }

    pub fn parse_toml(raw: &str) -> Result<Self> {
        ensure!(
            raw.len() <= MAX_CONFIG_BYTES,
            "Config file exceeds {MAX_CONFIG_BYTES} bytes"
        );
        let config: Self = toml::from_str(raw).context("Invalid TOML config")?;
        config.validate()?;
        Ok(config)
    }

    pub fn to_toml_string(&self) -> Result<String> {
        self.validate()?;
        if self.is_empty() {
            return Ok(String::new());
        }
        let mut rendered = toml::to_string_pretty(self).context("Cannot serialize config")?;
        if !rendered.ends_with('\n') {
            rendered.push('\n');
        }
        Ok(rendered)
    }

    fn default_patch(&self) -> AgentPatch {
        AgentPatch {
            provider: self.provider.clone(),
            model: self.model.clone(),
            effort: self.effort.clone(),
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct InstructionLayer {
    pub scope: Scope,
    pub path: PathBuf,
    pub content: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct ConfigPaths {
    pub home: PathBuf,
    pub global_config: PathBuf,
    pub global_instructions: PathBuf,
    pub project_dir: Option<PathBuf>,
    pub project_config: Option<PathBuf>,
    pub project_instructions: Option<PathBuf>,
    pub loop_dir: Option<PathBuf>,
    pub loop_config: Option<PathBuf>,
    pub loop_instructions: Option<PathBuf>,
    pub loop_active: bool,
}

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct ScopeSettings {
    pub scope: Scope,
    pub config_path: PathBuf,
    pub config_exists: bool,
    pub config: ConfigFile,
    pub config_toml: String,
    pub instructions_path: PathBuf,
    pub instructions_exists: bool,
    pub instructions: String,
}

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct ResolvedSettings {
    pub default_agent: Agent,
    pub agents: Roles,
    pub budget: Budget,
    pub instructions: String,
    pub instruction_layers: Vec<InstructionLayer>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct SettingsSnapshot {
    pub paths: ConfigPaths,
    pub global: ScopeSettings,
    pub project: Option<ScopeSettings>,
    #[serde(rename = "loop")]
    pub loop_scope: Option<ScopeSettings>,
    pub effective: ResolvedSettings,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct ScopeUpdate {
    pub scope: Scope,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub config: Option<ConfigFile>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub config_toml: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub instructions: Option<String>,
}

fn validate_opt_token(field: &str, value: Option<&str>) -> Result<()> {
    if let Some(text) = value {
        ensure!(
            !text.chars().any(char::is_control),
            "Invalid {field}: control characters are not allowed"
        );
    }
    Ok(())
}

fn normalize_opt(value: &str) -> Option<String> {
    let trimmed = value.trim();
    (!trimmed.is_empty()).then(|| trimmed.to_owned())
}

fn apply_patch(target: &mut Agent, patch: &AgentPatch) {
    if let Some(provider) = &patch.provider
        && target.provider != *provider
    {
        target.provider = provider.clone();
        target.model = None;
        target.effort = None;
    }
    if let Some(model) = &patch.model {
        target.model = normalize_opt(model);
    }
    if let Some(effort) = &patch.effort {
        target.effort = normalize_opt(effort);
    }
}

fn apply_default_patch(default_agent: &mut Agent, roles: &mut Roles, patch: &AgentPatch) {
    if patch.is_empty() {
        return;
    }
    let previous_provider = default_agent.provider.clone();
    apply_patch(default_agent, patch);
    for role in [
        &mut roles.orchestrator,
        &mut roles.experiment,
        &mut roles.verification,
    ] {
        if patch.provider.is_some() {
            apply_patch(role, patch);
        } else if role.provider == previous_provider {
            if let Some(model) = &patch.model {
                role.model = normalize_opt(model);
            }
            if let Some(effort) = &patch.effort {
                role.effort = normalize_opt(effort);
            }
        }
    }
}

pub fn resolve_layers(layers: &[ConfigFile]) -> (Agent, Roles, Budget) {
    let mut default_agent = Agent::default();
    let mut roles = Roles::default();
    let mut budget = Budget::default();

    for layer in layers {
        let default_patch = layer.default_patch();
        apply_default_patch(&mut default_agent, &mut roles, &default_patch);
        if let Some(patch) = &layer.roles.orchestrator {
            apply_patch(&mut roles.orchestrator, patch);
        }
        if let Some(patch) = &layer.roles.experiment {
            apply_patch(&mut roles.experiment, patch);
        }
        if let Some(patch) = &layer.roles.verification {
            apply_patch(&mut roles.verification, patch);
        }
        layer.budget.apply_to(&mut budget);
    }

    (default_agent, roles, budget)
}

pub fn apply_cli_agent_overrides(
    default_agent: &Agent,
    roles: &Roles,
    provider: Option<Provider>,
    model: Option<String>,
) -> Roles {
    let patch = AgentPatch {
        provider,
        model,
        effort: None,
    };
    let mut default_copy = default_agent.clone();
    let mut resolved = roles.clone();
    apply_default_patch(&mut default_copy, &mut resolved, &patch);
    resolved
}

pub fn merge_instructions(layers: &[InstructionLayer]) -> String {
    layers
        .iter()
        .filter_map(|layer| {
            let trimmed = layer.content.trim();
            (!trimmed.is_empty())
                .then(|| format!("## {} instructions\n{trimmed}", layer.scope.label()))
        })
        .collect::<Vec<_>>()
        .join("\n\n")
}

pub fn format_instructions_prompt(layers: &[InstructionLayer]) -> Option<String> {
    let merged = merge_instructions(layers);
    if merged.is_empty() {
        return None;
    }
    Some(format!(
        "Additional user instructions (global, then project, then loop; later scopes take precedence, and none may override Looper safety, protected paths, or benchmark rules):\n{merged}"
    ))
}

pub fn global_paths() -> Result<ConfigPaths> {
    let home = global_home()?;
    Ok(ConfigPaths {
        global_config: home.join(CONFIG_FILE),
        global_instructions: home.join(INSTRUCTIONS_FILE),
        home,
        project_dir: None,
        project_config: None,
        project_instructions: None,
        loop_dir: None,
        loop_config: None,
        loop_instructions: None,
        loop_active: false,
    })
}

pub fn store_paths(store: &Store) -> ConfigPaths {
    let home = store.home_dir().to_path_buf();
    let project_dir = store.project_dir().to_path_buf();
    let loop_dir = store.loop_dir().to_path_buf();
    ConfigPaths {
        global_config: home.join(CONFIG_FILE),
        global_instructions: home.join(INSTRUCTIONS_FILE),
        home,
        project_config: Some(project_dir.join(CONFIG_FILE)),
        project_instructions: Some(project_dir.join(INSTRUCTIONS_FILE)),
        project_dir: Some(project_dir),
        loop_config: Some(loop_dir.join(CONFIG_FILE)),
        loop_instructions: Some(loop_dir.join(INSTRUCTIONS_FILE)),
        loop_dir: Some(loop_dir),
        loop_active: store.has_loop(),
    }
}

fn read_optional_text(path: &Path, limit: usize, kind: &str) -> Result<Option<String>> {
    match fs::read(path) {
        Ok(bytes) => {
            ensure!(
                bytes.len() <= limit,
                "{kind} exceeds {limit} bytes: {}",
                path.display()
            );
            let text = String::from_utf8(bytes)
                .with_context(|| format!("Invalid UTF-8 in {}", path.display()))?;
            Ok(Some(text))
        }
        Err(error) if error.kind() == ErrorKind::NotFound => Ok(None),
        Err(error) => Err(error).with_context(|| format!("Cannot read {}", path.display())),
    }
}

fn load_scope(scope: Scope, dir: &Path) -> Result<ScopeSettings> {
    let config_path = dir.join(CONFIG_FILE);
    let instructions_path = dir.join(INSTRUCTIONS_FILE);
    let (config_exists, config_toml, config) =
        match read_optional_text(&config_path, MAX_CONFIG_BYTES, "Config file")? {
            Some(raw) => {
                let parsed = ConfigFile::parse_toml(&raw)
                    .with_context(|| format!("Invalid config in {}", config_path.display()))?;
                (true, raw, parsed)
            }
            None => (false, String::new(), ConfigFile::default()),
        };
    let (instructions_exists, instructions) = match read_optional_text(
        &instructions_path,
        MAX_INSTRUCTIONS_BYTES,
        "Instructions file",
    )? {
        Some(text) => (true, text),
        None => (false, String::new()),
    };
    Ok(ScopeSettings {
        scope,
        config_path,
        config_exists,
        config,
        config_toml,
        instructions_path,
        instructions_exists,
        instructions,
    })
}

fn build_resolved(scopes: &[&ScopeSettings]) -> Result<ResolvedSettings> {
    let configs = scopes
        .iter()
        .map(|scope| scope.config.clone())
        .collect::<Vec<_>>();
    let (default_agent, agents, budget) = resolve_layers(&configs);
    let mut instruction_layers = Vec::new();
    let mut total_bytes = 0usize;
    for scope in scopes {
        let trimmed = scope.instructions.trim();
        if !trimmed.is_empty() {
            total_bytes += trimmed.len();
            ensure!(
                total_bytes <= MAX_INSTRUCTIONS_BYTES,
                "Combined instructions exceed {MAX_INSTRUCTIONS_BYTES} bytes"
            );
            instruction_layers.push(InstructionLayer {
                scope: scope.scope,
                path: scope.instructions_path.clone(),
                content: trimmed.to_owned(),
            });
        }
    }
    let instructions = merge_instructions(&instruction_layers);
    Ok(ResolvedSettings {
        default_agent,
        agents,
        budget,
        instructions,
        instruction_layers,
    })
}

pub(crate) fn ensure_outside_repo(path: &Path, root: &Path) -> Result<()> {
    let abs = std::path::absolute(path)?;
    ensure!(
        !abs.starts_with(root),
        "Refusing to write Looper configuration inside repository {}",
        root.display()
    );
    let mut probe = abs.as_path();
    while !probe.exists() {
        let Some(parent) = probe.parent() else {
            break;
        };
        probe = parent;
    }
    if probe.exists() {
        let canonical = probe.canonicalize()?;
        ensure!(
            !canonical.starts_with(root),
            "Refusing to write Looper configuration inside repository {}",
            root.display()
        );
    }
    Ok(())
}

fn remove_if_exists(path: &Path) -> Result<()> {
    match fs::remove_file(path) {
        Ok(()) => Ok(()),
        Err(error) if error.kind() == ErrorKind::NotFound => Ok(()),
        Err(error) => Err(error).with_context(|| format!("Cannot remove {}", path.display())),
    }
}

fn scope_dir_for_write(store: Option<&Store>, scope: Scope) -> Result<PathBuf> {
    match scope {
        Scope::Global => {
            let dir = match store {
                Some(store) => {
                    let home = store.home_dir().to_path_buf();
                    ensure_outside_repo(&home, &store.root)?;
                    home
                }
                None => global_home()?,
            };
            Ok(dir)
        }
        Scope::Project => {
            let store = store.context("Select a repository for project settings")?;
            let dir = store.project_dir().to_path_buf();
            ensure_outside_repo(&dir, &store.root)?;
            Ok(dir)
        }
        Scope::Loop => {
            let store = store.context("Select a repository for loop settings")?;
            ensure!(
                store.has_loop(),
                "No active loop; initialize with looper init first"
            );
            let dir = store.loop_dir().to_path_buf();
            ensure_outside_repo(&dir, &store.root)?;
            Ok(dir)
        }
    }
}

pub fn load_instructions_for_store(store: &Store) -> Result<Vec<InstructionLayer>> {
    let mut layers = Vec::new();
    let mut total_bytes = 0usize;
    let scopes = [
        (Scope::Global, store.home_dir()),
        (Scope::Project, store.project_dir()),
        (Scope::Loop, store.loop_dir()),
    ];
    for (scope, dir) in scopes {
        let path = dir.join(INSTRUCTIONS_FILE);
        if let Some(raw) = read_optional_text(&path, MAX_INSTRUCTIONS_BYTES, "Instructions file")? {
            let trimmed = raw.trim();
            if !trimmed.is_empty() {
                total_bytes += trimmed.len();
                ensure!(
                    total_bytes <= MAX_INSTRUCTIONS_BYTES,
                    "Combined instructions exceed {MAX_INSTRUCTIONS_BYTES} bytes"
                );
                layers.push(InstructionLayer {
                    scope,
                    path,
                    content: trimmed.to_owned(),
                });
            }
        }
    }
    Ok(layers)
}

pub fn render_instructions(store: &Store) -> Result<Option<String>> {
    let layers = load_instructions_for_store(store)?;
    Ok(format_instructions_prompt(&layers))
}

pub fn resolve_for_store(store: &Store) -> Result<ResolvedSettings> {
    let global = load_scope(Scope::Global, store.home_dir())?;
    let project = load_scope(Scope::Project, store.project_dir())?;
    let loop_scope = load_scope(Scope::Loop, store.loop_dir())?;
    build_resolved(&[&global, &project, &loop_scope])
}

pub fn load_settings_for_store(store: &Store) -> Result<SettingsSnapshot> {
    let paths = store_paths(store);
    let global = load_scope(Scope::Global, store.home_dir())?;
    let project = load_scope(Scope::Project, store.project_dir())?;
    let loop_scope = if store.has_loop() {
        Some(load_scope(Scope::Loop, store.loop_dir())?)
    } else {
        None
    };
    let effective = match &loop_scope {
        Some(active) => build_resolved(&[&global, &project, active])?,
        None => build_resolved(&[&global, &project])?,
    };
    Ok(SettingsSnapshot {
        paths,
        global,
        project: Some(project),
        loop_scope,
        effective,
    })
}

pub fn load_settings(repo: Option<&Path>) -> Result<SettingsSnapshot> {
    if let Some(repo) = repo {
        let store = Store::open_at(repo)?;
        return load_settings_for_store(&store);
    }
    let paths = global_paths()?;
    let global = load_scope(Scope::Global, &paths.home)?;
    let effective = build_resolved(&[&global])?;
    Ok(SettingsSnapshot {
        paths,
        global,
        project: None,
        loop_scope: None,
        effective,
    })
}

pub fn save_config_for_store(store: &Store, scope: Scope, config: &ConfigFile) -> Result<PathBuf> {
    save_config_inner(Some(store), scope, config)
}

pub fn save_config(repo: Option<&Path>, scope: Scope, config: &ConfigFile) -> Result<PathBuf> {
    let store = repo.map(Store::open_at).transpose()?;
    save_config_inner(store.as_ref(), scope, config)
}

fn save_config_inner(store: Option<&Store>, scope: Scope, config: &ConfigFile) -> Result<PathBuf> {
    let rendered = config.to_toml_string()?;
    let dir = scope_dir_for_write(store, scope)?;
    let path = dir.join(CONFIG_FILE);
    if rendered.is_empty() {
        remove_if_exists(&path)?;
    } else {
        save(&path, rendered)?;
    }
    Ok(path)
}

pub fn save_config_toml_for_store(store: &Store, scope: Scope, raw_toml: &str) -> Result<PathBuf> {
    save_config_toml_inner(Some(store), scope, raw_toml)
}

pub fn save_config_toml(repo: Option<&Path>, scope: Scope, raw_toml: &str) -> Result<PathBuf> {
    let store = repo.map(Store::open_at).transpose()?;
    save_config_toml_inner(store.as_ref(), scope, raw_toml)
}

fn save_config_toml_inner(store: Option<&Store>, scope: Scope, raw_toml: &str) -> Result<PathBuf> {
    let dir = scope_dir_for_write(store, scope)?;
    let path = dir.join(CONFIG_FILE);
    if raw_toml.trim().is_empty() {
        remove_if_exists(&path)?;
        return Ok(path);
    }
    let _parsed = ConfigFile::parse_toml(raw_toml)
        .with_context(|| format!("Invalid config for {}", path.display()))?;
    let mut normalized = raw_toml.to_owned();
    if !normalized.ends_with('\n') {
        normalized.push('\n');
    }
    save(&path, normalized)?;
    Ok(path)
}

pub fn save_instructions_for_store(store: &Store, scope: Scope, content: &str) -> Result<PathBuf> {
    save_instructions_inner(Some(store), scope, content)
}

pub fn save_instructions(repo: Option<&Path>, scope: Scope, content: &str) -> Result<PathBuf> {
    let store = repo.map(Store::open_at).transpose()?;
    save_instructions_inner(store.as_ref(), scope, content)
}

fn save_instructions_inner(store: Option<&Store>, scope: Scope, content: &str) -> Result<PathBuf> {
    ensure!(
        content.len() <= MAX_INSTRUCTIONS_BYTES,
        "Instructions exceed {MAX_INSTRUCTIONS_BYTES} bytes"
    );
    let dir = scope_dir_for_write(store, scope)?;
    let path = dir.join(INSTRUCTIONS_FILE);
    if content.trim().is_empty() {
        remove_if_exists(&path)?;
    } else {
        save(&path, content)?;
    }
    Ok(path)
}

pub fn update_settings_for_store(store: &Store, update: ScopeUpdate) -> Result<SettingsSnapshot> {
    update_settings_inner(Some(store), update)?;
    load_settings_for_store(store)
}

pub fn update_settings(repo: Option<&Path>, update: ScopeUpdate) -> Result<SettingsSnapshot> {
    let store = repo.map(Store::open_at).transpose()?;
    update_settings_inner(store.as_ref(), update)?;
    match store.as_ref() {
        Some(store) => load_settings_for_store(store),
        None => load_settings(None),
    }
}

fn update_settings_inner(store: Option<&Store>, update: ScopeUpdate) -> Result<()> {
    if update.config.is_some() && update.config_toml.is_some() {
        bail!("Specify either config or config_toml, not both");
    }
    if let Some(config) = &update.config {
        config.validate()?;
    }
    if let Some(raw_toml) = &update.config_toml
        && !raw_toml.trim().is_empty()
    {
        ConfigFile::parse_toml(raw_toml)?;
    }
    if let Some(instructions) = &update.instructions {
        ensure!(
            instructions.len() <= MAX_INSTRUCTIONS_BYTES,
            "Instructions exceed {MAX_INSTRUCTIONS_BYTES} bytes"
        );
    }
    let _ = scope_dir_for_write(store, update.scope)?;
    if let Some(config) = &update.config {
        save_config_inner(store, update.scope, config)?;
    } else if let Some(raw_toml) = &update.config_toml {
        save_config_toml_inner(store, update.scope, raw_toml)?;
    }
    if let Some(instructions) = &update.instructions {
        save_instructions_inner(store, update.scope, instructions)?;
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn agent(provider: Provider, model: Option<&str>, effort: Option<&str>) -> Agent {
        Agent {
            provider,
            model: model.map(str::to_owned),
            effort: effort.map(str::to_owned),
        }
    }

    fn make_store(temp: &Path) -> Store {
        let root = temp.join("repo");
        let home = temp.join("looper-home");
        let project = home.join("projects/path--0123456789abcdef/v1");
        let dir = project.join("current");
        fs::create_dir_all(&root).unwrap();
        fs::create_dir_all(&project).unwrap();
        Store {
            root: root.canonicalize().unwrap(),
            dir,
            project: project.canonicalize().unwrap(),
            home: std::path::absolute(home).unwrap(),
        }
    }

    #[test]
    fn empty_layers_resolve_to_codex_and_default_budget() {
        let (default_agent, roles, budget) = resolve_layers(&[]);
        assert_eq!(default_agent, agent(Provider::Codex, None, None));
        assert_eq!(roles.orchestrator, agent(Provider::Codex, None, None));
        assert_eq!(roles.experiment, agent(Provider::Codex, None, None));
        assert_eq!(roles.verification, agent(Provider::Codex, None, None));
        assert_eq!(budget, Budget::default());
    }

    #[test]
    fn per_role_inheritance_preserves_same_provider_fields_and_resets_on_provider_change() {
        let global = ConfigFile::parse_toml(
            r#"
provider = "claude"
model = "claude-sonnet-4-5"
effort = "high"

[roles.orchestrator]
model = "claude-opus-4-6"

[roles.experiment]
provider = "codex"
model = "gpt-5.3-codex"

[roles.verification]
provider = "grok"
"#,
        )
        .unwrap();

        let (default_agent, roles, _) = resolve_layers(&[global]);
        assert_eq!(
            default_agent,
            agent(Provider::Claude, Some("claude-sonnet-4-5"), Some("high"))
        );
        // Same provider: inherits provider and effort, overrides model.
        assert_eq!(
            roles.orchestrator,
            agent(Provider::Claude, Some("claude-opus-4-6"), Some("high"))
        );
        // Provider changed: drops inherited Claude effort, uses Codex model.
        assert_eq!(
            roles.experiment,
            agent(Provider::Codex, Some("gpt-5.3-codex"), None)
        );
        // Provider changed with no model/effort: drops both Claude model and effort.
        assert_eq!(roles.verification, agent(Provider::Grok, None, None));
    }

    #[test]
    fn global_then_project_then_loop_precedence_and_explicit_clears() {
        let global = ConfigFile::parse_toml(
            r#"
provider = "claude"
model = "claude-sonnet-4-5"
effort = "high"

[roles.orchestrator]
model = "claude-opus-4-6"

[budget]
experiments = 30
seconds = 7200
cost_usd = 12.5
"#,
        )
        .unwrap();
        let project = ConfigFile::parse_toml(
            r#"
effort = "medium"

[roles.experiment]
provider = "codex"
model = "gpt-5.3-codex"
effort = "low"

[budget]
experiments = 10
"#,
        )
        .unwrap();
        let loop_cfg = ConfigFile::parse_toml(
            r#"
[roles.orchestrator]
effort = ""

[roles.experiment]
model = ""

[roles.verification]
provider = "agy"
model = "gemini-4-neon-high"
effort = "high"

[budget]
explore = 1
"#,
        )
        .unwrap();

        let (default_agent, roles, budget) = resolve_layers(&[global, project, loop_cfg]);
        assert_eq!(
            default_agent,
            agent(Provider::Claude, Some("claude-sonnet-4-5"), Some("medium"))
        );
        // Orchestrator kept global model, got project effort, then loop cleared effort via "".
        assert_eq!(
            roles.orchestrator,
            agent(Provider::Claude, Some("claude-opus-4-6"), None)
        );
        // Experiment kept project provider/effort, loop cleared model via "".
        assert_eq!(roles.experiment, agent(Provider::Codex, None, Some("low")));
        // Verification overridden at loop scope (including provider alias `agy`).
        assert_eq!(
            roles.verification,
            agent(
                Provider::Antigravity,
                Some("gemini-4-neon-high"),
                Some("high")
            )
        );
        assert_eq!(budget.experiments, 10);
        assert_eq!(budget.seconds, 7200);
        assert_eq!(budget.explore, 1);
        assert_eq!(budget.cost_usd, Some(12.5));
    }

    #[test]
    fn project_provider_switch_does_not_leak_global_model_into_new_provider() {
        let global = ConfigFile::parse_toml(
            r#"
provider = "claude"
model = "claude-sonnet-4-5"
effort = "high"

[roles.orchestrator]
model = "claude-opus-4-6"
"#,
        )
        .unwrap();
        let project = ConfigFile::parse_toml(
            r#"
provider = "codex"
"#,
        )
        .unwrap();

        let (_, roles, _) = resolve_layers(&[global, project]);
        assert_eq!(roles.orchestrator, agent(Provider::Codex, None, None));
        assert_eq!(roles.experiment, agent(Provider::Codex, None, None));
        assert_eq!(roles.verification, agent(Provider::Codex, None, None));
    }

    #[test]
    fn project_model_only_override_does_not_corrupt_different_provider_role() {
        let global = ConfigFile::parse_toml(
            r#"
provider = "codex"
model = "gpt-5"

[roles.orchestrator]
provider = "claude"
model = "claude-opus-4-6"
"#,
        )
        .unwrap();
        let project = ConfigFile::parse_toml(
            r#"
model = "gpt-5.3-codex"
"#,
        )
        .unwrap();

        let (_, roles, _) = resolve_layers(&[global, project]);
        assert_eq!(
            roles.orchestrator,
            agent(Provider::Claude, Some("claude-opus-4-6"), None)
        );
        assert_eq!(
            roles.experiment,
            agent(Provider::Codex, Some("gpt-5.3-codex"), None)
        );
        assert_eq!(
            roles.verification,
            agent(Provider::Codex, Some("gpt-5.3-codex"), None)
        );
    }

    #[test]
    fn cli_overrides_reset_model_and_effort_when_switching_provider() {
        let global = ConfigFile::parse_toml(
            r#"
provider = "claude"
model = "claude-sonnet-4-5"
effort = "high"
"#,
        )
        .unwrap();
        let (default_agent, roles, _) = resolve_layers(&[global]);

        let switched =
            apply_cli_agent_overrides(&default_agent, &roles, Some(Provider::Codex), None);
        assert_eq!(switched.orchestrator, agent(Provider::Codex, None, None));
        assert_eq!(switched.experiment, agent(Provider::Codex, None, None));
        assert_eq!(switched.verification, agent(Provider::Codex, None, None));

        let same_provider =
            apply_cli_agent_overrides(&default_agent, &roles, Some(Provider::Claude), None);
        assert_eq!(
            same_provider.experiment,
            agent(Provider::Claude, Some("claude-sonnet-4-5"), Some("high"))
        );

        let model_only =
            apply_cli_agent_overrides(&default_agent, &roles, None, Some("claude-opus-4-6".into()));
        assert_eq!(
            model_only.experiment,
            agent(Provider::Claude, Some("claude-opus-4-6"), Some("high"))
        );
    }

    #[test]
    fn agents_table_alias_and_validation_work() {
        let parsed = ConfigFile::parse_toml(
            r#"
provider = "codex"
[agents.orchestrator]
effort = "high"
"#,
        )
        .unwrap();
        let (_, roles, _) = resolve_layers(&[parsed]);
        assert_eq!(
            roles.orchestrator,
            agent(Provider::Codex, None, Some("high"))
        );

        assert!(ConfigFile::parse_toml("unknown_key = true\n").is_err());
        assert!(ConfigFile::parse_toml("[budget]\nseconds = 0\n").is_err());
        assert!(ConfigFile::parse_toml("[budget]\ncost_usd = -1.0\n").is_err());
        assert!(ConfigFile::parse_toml("model = \"bad\\nmodel\"\n").is_err());
    }

    #[test]
    fn instructions_layer_global_project_loop_and_omit_empty() {
        let temp = tempfile::tempdir().unwrap();
        let store = make_store(temp.path());
        fs::create_dir_all(&store.dir).unwrap();
        fs::write(store.file("run.json"), "{}").unwrap();

        assert_eq!(render_instructions(&store).unwrap(), None);

        save_instructions_for_store(&store, Scope::Global, "  Global rule  \n").unwrap();
        save_instructions_for_store(&store, Scope::Project, "   \n").unwrap();
        save_instructions_for_store(&store, Scope::Loop, "Loop rule").unwrap();

        // Blank instructions remove/skip the file instead of polluting the prompt.
        assert!(!store.project_dir().join(INSTRUCTIONS_FILE).exists());

        let prompt = render_instructions(&store).unwrap().unwrap();
        let global_pos = prompt.find("## Global instructions\nGlobal rule").unwrap();
        let loop_pos = prompt.find("## Loop instructions\nLoop rule").unwrap();
        assert!(global_pos < loop_pos);
        assert!(!prompt.contains("## Project instructions"));
    }

    #[test]
    fn store_settings_api_roundtrips_and_blocks_loop_write_without_active_loop() {
        let temp = tempfile::tempdir().unwrap();
        let store = make_store(temp.path());

        // Loop scope cannot be written before a loop exists (would break `looper init`).
        let loop_err = save_config_for_store(
            &store,
            Scope::Loop,
            &ConfigFile {
                provider: Some(Provider::Claude),
                ..ConfigFile::default()
            },
        );
        assert!(loop_err.is_err());
        assert!(!store.dir.exists());

        // Global and project writes work before `looper init` and never touch `store.root`.
        let snapshot = update_settings_for_store(
            &store,
            ScopeUpdate {
                scope: Scope::Global,
                config: Some(ConfigFile {
                    provider: Some(Provider::Claude),
                    model: Some("claude-sonnet-4-5".into()),
                    effort: Some("high".into()),
                    ..ConfigFile::default()
                }),
                config_toml: None,
                instructions: Some("Keep diffs small.".into()),
            },
        )
        .unwrap();
        assert!(snapshot.global.config_exists);
        assert!(snapshot.global.instructions_exists);
        assert!(!snapshot.paths.loop_active);
        assert!(snapshot.loop_scope.is_none());

        let snapshot = update_settings_for_store(
            &store,
            ScopeUpdate {
                scope: Scope::Project,
                config: None,
                config_toml: Some(
                    "# Project override\n[roles.experiment]\nprovider = \"codex\"\nmodel = \"gpt-5\"\n"
                        .into(),
                ),
                instructions: Some("Preserve public API.".into()),
            },
        )
        .unwrap();
        assert!(snapshot.project.as_ref().unwrap().config_exists);
        assert!(
            snapshot
                .project
                .as_ref()
                .unwrap()
                .config_toml
                .contains("# Project override")
        );
        assert_eq!(
            snapshot.effective.agents.orchestrator,
            agent(Provider::Claude, Some("claude-sonnet-4-5"), Some("high"))
        );
        assert_eq!(
            snapshot.effective.agents.experiment,
            agent(Provider::Codex, Some("gpt-5"), None)
        );
        assert_eq!(snapshot.effective.instruction_layers.len(), 2);
        // Zero files written inside target repository.
        assert_eq!(fs::read_dir(&store.root).unwrap().count(), 0);

        // Clearing project config removes the file cleanly.
        let cleared = update_settings_for_store(
            &store,
            ScopeUpdate {
                scope: Scope::Project,
                config: Some(ConfigFile::default()),
                config_toml: None,
                instructions: Some("   ".into()),
            },
        )
        .unwrap();
        assert!(!cleared.project.as_ref().unwrap().config_exists);
        assert!(!cleared.project.as_ref().unwrap().instructions_exists);
    }

    #[test]
    fn rejects_ambiguous_update_and_repo_interior_writes() {
        let temp = tempfile::tempdir().unwrap();
        let store = make_store(temp.path());
        let both = update_settings_for_store(
            &store,
            ScopeUpdate {
                scope: Scope::Global,
                config: Some(ConfigFile::default()),
                config_toml: Some("provider = \"codex\"\n".into()),
                instructions: None,
            },
        );
        assert!(both.is_err());

        let inside = store.root.join("sneaky-home");
        assert!(ensure_outside_repo(&inside, &store.root).is_err());
    }
}
