export type StateBoardItem = {
  alt: string;
  note?: string;
  src: string;
  state: string;
};

export type StateBoardSeedItem = {
  alt: string;
  label: string;
  note?: string;
  state: string;
};

export type StateBoardSeedGroup = {
  items: StateBoardSeedItem[];
  note: string;
  title: string;
};

export type StateBoardGroup = {
  items: StateBoardItem[];
  note: string;
  title: string;
};

export const stateBoardSeeds: StateBoardSeedGroup[] = [
  {
    title: "Button / Generate CTA Large",
    note: "Large primary action button, grouped by interaction state.",
    items: [
      { alt: "Generate normal", label: "button_generate_state_01", state: "normal" },
      { alt: "Generate hover", label: "button_generate_state_02", state: "hover" },
      { alt: "Generate pushed", label: "button_generate_state_03", state: "pushed" },
    ],
  },
  {
    title: "Button / Dark Small",
    note: "Dark secondary button family.",
    items: [
      { alt: "Dark small normal", label: "button_gray_small_state_01", state: "normal" },
      { alt: "Dark small hover", label: "button_gray_small_state_02", state: "hover" },
      { alt: "Dark small pushed", label: "button_gray_small_state_03", state: "pushed" },
      { alt: "Dark small disabled", label: "button_gray_small_state_05", state: "disabled" },
    ],
  },
  {
    title: "Button / Gold Small",
    note: "Gold selected or emphasized small button family.",
    items: [
      { alt: "Gold small normal", label: "button_gold_small_state_01", state: "normal" },
      { alt: "Gold small hover", label: "button_gold_small_state_02", state: "hover" },
      { alt: "Gold small pushed", label: "button_gold_small_state_03", state: "pushed" },
      { alt: "Gold small active", label: "button_gold_small_state_04", state: "active" },
    ],
  },
  {
    title: "Button / Orange Medium",
    note: "Orange medium action button family.",
    items: [
      { alt: "Orange medium normal", label: "button_orange_medium_state_01", state: "normal" },
      { alt: "Orange medium hover", label: "button_orange_medium_state_02", state: "hover" },
      { alt: "Orange medium pushed", label: "button_orange_medium_state_03", state: "pushed" },
      { alt: "Orange medium active", label: "button_orange_medium_state_04", state: "active" },
    ],
  },
  {
    title: "Button / Purple Medium",
    note: "Muted dark-purple control button family.",
    items: [
      { alt: "Purple medium normal", label: "button_purple_medium_state_01", state: "normal" },
      { alt: "Purple medium hover", label: "button_purple_medium_state_02", state: "hover" },
      { alt: "Purple medium pushed", label: "button_purple_medium_state_03", state: "pushed" },
      { alt: "Purple medium active", label: "button_purple_medium_state_04", state: "active" },
    ],
  },
  {
    title: "Button / Purple Small",
    note: "Small purple button family for compact controls and segmented actions.",
    items: [
      { alt: "Purple small normal", label: "button_purple_small_state_01", state: "normal" },
      { alt: "Purple small hover", label: "button_purple_small_state_02", state: "hover" },
      { alt: "Purple small pushed", label: "button_purple_small_state_03", state: "pushed" },
      { alt: "Purple small active", label: "button_purple_small_state_04", state: "active" },
    ],
  },
  {
    title: "Button / Back Square Small",
    note: "Back button square family from the reference sheet.",
    items: [
      { alt: "Back square normal", label: "button_back_square_small_state_01", state: "normal" },
      { alt: "Back square hover", label: "button_back_square_small_state_02", state: "hover" },
      { alt: "Back square pushed", label: "button_back_square_small_state_03", state: "pushed" },
    ],
  },
  {
    title: "Tab / Image To 3D vs Text To 3D",
    note: "Segmented workbench mode switch.",
    items: [
      { alt: "Image to 3D selected", label: "button_image_to_3d_gold", state: "selected" },
      { alt: "Text to 3D idle", label: "button_text_to_3d_dark", state: "idle" },
    ],
  },
  {
    title: "Tab / Home Nav",
    note: "Top navigation tab states.",
    items: [
      { alt: "Home selected", label: "tab_home_selected_frame", state: "selected" },
      { alt: "Wide outline", label: "tab_outline_wide_dark", state: "outline" },
      { alt: "Toggle dark", label: "toggle_bar_dark_wide", state: "toggle" },
    ],
  },
  {
    title: "Tab / Toggle Alt",
    note: "Alternative dark toggle bar shell from the tab asset set.",
    items: [
      { alt: "Toggle dark alt", label: "toggle_bar_dark_alt", state: "toggle-alt" },
      { alt: "Toggle dark wide", label: "toggle_bar_dark_wide", state: "toggle-wide" },
    ],
  },
  {
    title: "Arrow / Left Side Arrow",
    note: "Large left navigation arrow.",
    items: [
      { alt: "Left normal", label: "side_arrow_left_dark_normal", state: "normal" },
      { alt: "Left hover", label: "side_arrow_left_dark_hover", state: "hover" },
      { alt: "Left disabled", label: "side_arrow_left_dark_disabled", state: "disabled" },
    ],
  },
  {
    title: "Arrow / Right Side Arrow",
    note: "Large right navigation arrow.",
    items: [
      { alt: "Right normal", label: "side_arrow_right_dark_normal", state: "normal" },
      { alt: "Right hover", label: "side_arrow_right_dark_hover", state: "hover" },
      { alt: "Right disabled", label: "side_arrow_right_dark_disabled", state: "disabled" },
    ],
  },
  {
    title: "Arrow / Large Angle Left",
    note: "Large left angle icon family with complete state progression.",
    items: [
      { alt: "Angle left state 01", label: "icon_angle_left_large_state_01", state: "normal" },
      { alt: "Angle left state 02", label: "icon_angle_left_large_state_02", state: "hover" },
      { alt: "Angle left state 03", label: "icon_angle_left_large_state_03", state: "pushed" },
      { alt: "Angle left state 04", label: "icon_angle_left_large_state_04", state: "disabled" },
    ],
  },
  {
    title: "Arrow / Large Angle Right",
    note: "Large right angle icon family with complete state progression.",
    items: [
      { alt: "Angle right state 01", label: "icon_angle_right_large_state_01", state: "normal" },
      { alt: "Angle right state 02", label: "icon_angle_right_large_state_02", state: "hover" },
      { alt: "Angle right state 03", label: "icon_angle_right_large_state_03", state: "pushed" },
      { alt: "Angle right state 04", label: "icon_angle_right_large_state_04", state: "disabled" },
    ],
  },
  {
    title: "Arrow / Compact Chevron",
    note: "Small inline chevron family.",
    items: [
      { alt: "Chevron left normal", label: "icon_chevron_left_small_01", state: "left-normal" },
      { alt: "Chevron left hover", label: "icon_chevron_left_small_03", state: "left-hover" },
      { alt: "Chevron left disabled", label: "icon_chevron_left_small_05_disabled", state: "left-disabled" },
      { alt: "Chevron right normal", label: "icon_chevron_right_small_01", state: "right-normal" },
      { alt: "Chevron right hover", label: "icon_chevron_right_small_03", state: "right-hover" },
      { alt: "Chevron right disabled", label: "icon_chevron_right_small_04_disabled", state: "right-disabled" },
    ],
  },
  {
    title: "Arrow / Compact Chevron Extended",
    note: "Remaining small chevron variants from the icon sheet.",
    items: [
      { alt: "Chevron left state 02", label: "icon_chevron_left_small_02", state: "left-alt-02" },
      { alt: "Chevron left state 04", label: "icon_chevron_left_small_04", state: "left-alt-04" },
      { alt: "Chevron left state 06", label: "icon_chevron_left_small_06", state: "left-alt-06" },
      { alt: "Chevron left state 07", label: "icon_chevron_left_small_07", state: "left-alt-07" },
      { alt: "Chevron left state 08", label: "icon_chevron_left_small_08", state: "left-alt-08" },
      { alt: "Chevron right state 02", label: "icon_chevron_right_small_02", state: "right-alt-02" },
      { alt: "Chevron right state 05 disabled", label: "icon_chevron_right_small_05_disabled", state: "right-alt-05" },
    ],
  },
  {
    title: "Metric / Counter Icons",
    note: "Core stat icons used in cards and profile bars.",
    items: [
      { alt: "Eye gray medium", label: "icon_eye_gray_medium", state: "views" },
      { alt: "Heart gray medium", label: "icon_heart_gray_medium", state: "likes" },
      { alt: "Star gray medium", label: "icon_star_gray_medium", state: "favorites" },
      { alt: "Users outline", label: "icon_users_outline_small", state: "followers" },
      { alt: "Cube outline", label: "icon_cube_outline_small", state: "models" },
    ],
  },
  {
    title: "Metric / Heart Variants",
    note: "Small, tiny, and alternate heart icons from the metric set.",
    items: [
      { alt: "Heart gray small", label: "icon_heart_gray_small", state: "gray-small" },
      { alt: "Heart gray tiny", label: "icon_heart_gray_tiny", state: "gray-tiny" },
      { alt: "Heart orange small", label: "icon_heart_orange_small", state: "orange-small" },
      { alt: "Heart orange small alt", label: "icon_heart_orange_small_alt", state: "orange-small-alt" },
      { alt: "Heart orange tiny", label: "icon_heart_orange_tiny", state: "orange-tiny" },
      { alt: "Heart orange tiny alt", label: "icon_heart_orange_tiny_alt", state: "orange-tiny-alt" },
    ],
  },
  {
    title: "Metric / Star Variants",
    note: "Small, tiny, and alternate star icons from the metric set.",
    items: [
      { alt: "Star gray small", label: "icon_star_gray_small", state: "gray-small" },
      { alt: "Star gray tiny", label: "icon_star_gray_tiny", state: "gray-tiny" },
      { alt: "Star gold small", label: "icon_star_gold_small", state: "gold-small" },
      { alt: "Star gold small alt", label: "icon_star_gold_small_alt", state: "gold-small-alt" },
      { alt: "Star gold tiny", label: "icon_star_gold_tiny", state: "gold-tiny" },
      { alt: "Star gold tiny alt", label: "icon_star_gold_tiny_alt", state: "gold-tiny-alt" },
    ],
  },
  {
    title: "Metric / Coin And Price Frame",
    note: "Price and credit presentation combo.",
    items: [
      { alt: "Coin badge", label: "icon_coin_badge_small", state: "coin-badge" },
      { alt: "Price frame", label: "status_bar_with_coin_left", state: "price-frame" },
      { alt: "Empty wide status bar", label: "status_bar_empty_wide", state: "wide-bar" },
    ],
  },
  {
    title: "Avatar / Base Assets",
    note: "Avatar placeholder, logo, and status circles.",
    items: [
      { alt: "Avatar placeholder", label: "icon_user_avatar_placeholder", state: "placeholder" },
      { alt: "Logo small", label: "logo_thorns_tavern_small", state: "logo" },
      { alt: "Status red circle", label: "icon_status_circle_red", state: "status" },
      { alt: "Radio dot", label: "icon_radio_dot_small", state: "selection" },
    ],
  },
  {
    title: "Ribbon / Label Assets",
    note: "Text-like decorative assets.",
    items: [
      { alt: "Wordmark", label: "logo_thorns_tavern_wordmark", state: "wordmark" },
      { alt: "Add to cart", label: "label_add_to_cart_text", state: "add-to-cart" },
      { alt: "Print now", label: "label_print_now_text", state: "print-now" },
      { alt: "Gold glow", label: "gold_glow_small", state: "glow" },
    ],
  },
  {
    title: "Ribbon / Glow Alt",
    note: "Alternate glow accent from the effect sheet.",
    items: [
      { alt: "Gold glow", label: "gold_glow_small", state: "glow" },
      { alt: "Gold glow alt", label: "gold_glow_small_alt", state: "glow-alt" },
    ],
  },
  {
    title: "Nav / Action Icons",
    note: "Top navigation and toolbar icon family.",
    items: [
      { alt: "Bell line", label: "icon_notification_bell_line", state: "bell-line" },
      { alt: "Bell gold", label: "icon_bell_gold_small", state: "bell-gold" },
      { alt: "Cart line", label: "icon_cart_line", state: "cart-line" },
      { alt: "Cart emphasis", label: "icon_cart_line_emphasis_small", state: "cart-emphasis" },
      { alt: "Cart gold", label: "icon_cart_gold_small", state: "cart-gold" },
    ],
  },
  {
    title: "Nav / Chrome",
    note: "Navigation chrome and separators.",
    items: [
      { alt: "Top nav background", label: "top_nav_background", state: "background" },
      { alt: "Center separator", label: "nav_center_separator_bar", state: "separator" },
      { alt: "Chevron down", label: "nav_chevron_down_small", state: "chevron" },
      { alt: "Logo small", label: "logo_thorns_tavern_small", state: "logo" },
    ],
  },
  {
    title: "Panel / Bars",
    note: "Reusable bar and strip surfaces for panels, metrics, and row separators.",
    items: [
      { alt: "Status with coin left", label: "status_bar_with_coin_left", state: "coin-left" },
      { alt: "Status empty wide", label: "status_bar_empty_wide", state: "wide-empty" },
      { alt: "Double row line", label: "double_row_list_line_with_chevrons", state: "double-row" },
      { alt: "Blur center", label: "loading_bar_blur_center", state: "blur-center" },
    ],
  },
  {
    title: "Input / Search Icons",
    note: "Search and field-support icons for inputs.",
    items: [
      { alt: "Search small", label: "icon_search_line_small", state: "normal" },
      { alt: "Search tiny", label: "icon_search_line_tiny", state: "compact" },
      { alt: "Radio dot", label: "icon_radio_dot_small", state: "selected" },
    ],
  },
  {
    title: "Input / Slots And Tools",
    note: "Input-adjacent utility placeholders and tools.",
    items: [
      { alt: "Icon slot placeholder", label: "icon_slot_placeholder_24", state: "slot" },
      { alt: "Print tool small", label: "icon_print_tool_small", state: "print-tool" },
    ],
  },
  {
    title: "Utility / Ellipsis Small",
    note: "Small action menu states.",
    items: [
      { alt: "Ellipsis small 01", label: "icon_ellipsis_small_01", state: "normal" },
      { alt: "Ellipsis small 02", label: "icon_ellipsis_small_02", state: "hover" },
      { alt: "Ellipsis small 03", label: "icon_ellipsis_small_03", state: "pushed" },
      { alt: "Ellipsis small 04 disabled", label: "icon_ellipsis_small_04_disabled", state: "disabled" },
    ],
  },
  {
    title: "Utility / Ellipsis Medium",
    note: "Medium action menu states.",
    items: [
      { alt: "Ellipsis medium 01", label: "icon_ellipsis_medium_state_01", state: "normal" },
      { alt: "Ellipsis medium 02", label: "icon_ellipsis_medium_state_02", state: "hover" },
      { alt: "Ellipsis medium 03", label: "icon_ellipsis_medium_state_03", state: "pushed" },
      { alt: "Ellipsis medium disabled", label: "icon_ellipsis_medium_state_04_disabled", state: "disabled" },
      { alt: "Ellipsis medium light", label: "icon_ellipsis_medium_light", state: "light" },
    ],
  },
];

export function getStateBoardLabels() {
  return [...new Set(stateBoardSeeds.flatMap((group) => group.items.map((item) => item.label)))];
}

export function createStateBoardGroups(asset: (label: string) => string): StateBoardGroup[] {
  return stateBoardSeeds.map((group) => ({
    ...group,
    items: group.items.map((item) => ({
      alt: item.alt,
      note: item.note,
      src: asset(item.label),
      state: item.state,
    })),
  }));
}
