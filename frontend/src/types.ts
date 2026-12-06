// Minimal Home Assistant frontend types used by the card (no dependency on HA's code).

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
  last_changed: string;
}

export interface HassEntityRegistryDisplayEntry {
  entity_id: string;
  platform?: string;
  device_id?: string;
}

export interface HassArea {
  area_id: string;
  name: string;
}

export interface HomeAssistant {
  states: Record<string, HassEntity>;
  entities?: Record<string, HassEntityRegistryDisplayEntry>;
  areas?: Record<string, HassArea>;
  language: string;
  user?: { is_admin: boolean };
  config?: { unit_system?: { temperature?: string } };
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  callService(
    domain: string,
    service: string,
    data?: Record<string, unknown>,
  ): Promise<unknown>;
}

export interface CardConfig {
  type: string;
  title?: string;
  area?: string;
  show_add?: boolean;
}

export interface Limits {
  min?: number;
  max?: number;
}

export interface Plant {
  plant_id: string;
  name: string;
  area_id: string | null;
  preset_ref: { key: string; version: number } | null;
  sources: Record<string, string[]>;
  limits: Record<string, Limits>;
  watering: { trigger: string; every_days: number; amount_ml?: number | null };
  pot: { size?: string; volume_ml?: number };
  entities: Record<string, string>;
  plant_type?: { key: string; name: string; version: number; update_available: boolean } | null;
  batteries?: string[];
}

export interface Preset {
  key: string;
  name: string;
  label?: string;
  aliases?: string[];
  icon?: string | null;
  care?: { light: string; temperature: string; humidity: string; water: string; mix?: string } | null;
  reference?: { title: string; url: string } | null;
  source: string;
  limits: Record<string, Limits>;
  routines: { trigger: string; every_days: number }[];
  notes: string;
}

export interface FormMetric {
  key: string;
  group: "soil" | "room";
  device_class: string;
  exclusive: boolean;
  unit: string | null;
  exclude: string[];
}

export interface PlantForm {
  suggested: Record<string, string[]>;
  metrics: FormMetric[];
  pot_sizes: Record<string, number>;
  triggers: string[];
}
