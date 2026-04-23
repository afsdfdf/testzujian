import { ComponentLabDashboard } from "@/components/component-lab-dashboard";
import {
  buildAssetUrl,
  getAssetBySemanticLabel,
  getBundleSummary,
} from "@/lib/assets";
import { createStateBoardGroups, getStateBoardLabels } from "@/lib/state-board-data";

type MaterialAsset = {
  label: string;
  semanticLabel: string;
  src: string;
};

async function getMaterial(label: string): Promise<MaterialAsset> {
  const asset = await getAssetBySemanticLabel(label);

  if (!asset) {
    throw new Error(`Missing asset for semantic label: ${label}`);
  }

  return {
    label,
    semanticLabel: asset.semantic_label,
    src: buildAssetUrl(asset.relative_path),
  };
}

export default async function Home() {
  const summary = await getBundleSummary();

  const labels = [
    "button_generate_state_01",
    "button_generate_state_02",
    "button_generate_state_03",
    "button_gray_small_state_04",
    "icon_heart_orange_small",
    "icon_star_gold_small",
    "icon_star_gray_small",
    "side_arrow_left_light_hover",
    "side_arrow_right_light_hover",
    ...getStateBoardLabels(),
  ];

  const materials = await Promise.all([...new Set(labels)].map((label) => getMaterial(label)));
  const assetMap = Object.fromEntries(
    materials.map((item) => [item.semanticLabel, item.src]),
  ) as Record<string, string>;

  const materialMap = Object.fromEntries(
    materials.map((item) => [item.semanticLabel, item]),
  ) as Record<string, MaterialAsset>;

  const showcaseItems = [
    {
      id: "generate",
      title: "Generate CTA",
      note: "Primary CTA with normal, hover, and pressed states for quick click verification.",
      category: "buttons",
      states: {
        normal: assetMap.button_generate_state_01,
        hover: assetMap.button_generate_state_02,
        pressed: assetMap.button_generate_state_03,
      },
      materials: [
        materialMap.button_generate_state_01,
        materialMap.button_generate_state_02,
        materialMap.button_generate_state_03,
      ],
    },
    {
      id: "orange-medium",
      title: "Orange Medium Button",
      note: "Four-state main action button based on the orange frame family from the reference board.",
      category: "buttons",
      states: {
        normal: assetMap.button_orange_medium_state_01,
        hover: assetMap.button_orange_medium_state_02,
        pressed: assetMap.button_orange_medium_state_03,
        disabled: assetMap.button_orange_medium_state_04,
      },
      materials: [
        materialMap.button_orange_medium_state_01,
        materialMap.button_orange_medium_state_02,
        materialMap.button_orange_medium_state_03,
        materialMap.button_orange_medium_state_04,
      ],
    },
    {
      id: "gray-small",
      title: "Gray Small Button",
      note: "Compact secondary button for routine actions and dense layouts.",
      category: "buttons",
      states: {
        normal: assetMap.button_gray_small_state_01,
        hover: assetMap.button_gray_small_state_02,
        pressed: assetMap.button_gray_small_state_03,
        disabled: assetMap.button_gray_small_state_04,
      },
      materials: [
        materialMap.button_gray_small_state_01,
        materialMap.button_gray_small_state_02,
        materialMap.button_gray_small_state_03,
        materialMap.button_gray_small_state_04,
      ],
    },
    {
      id: "side-arrow",
      title: "Side Arrow",
      note: "Standalone navigation arrow for checking hover and disabled behavior.",
      category: "side_arrows",
      states: {
        normal: assetMap.side_arrow_right_dark_normal,
        hover: assetMap.side_arrow_right_light_hover,
        pressed: assetMap.side_arrow_right_dark_hover,
        disabled: assetMap.side_arrow_right_dark_disabled,
      },
      materials: [
        materialMap.side_arrow_left_dark_normal,
        materialMap.side_arrow_left_light_hover,
        materialMap.side_arrow_right_dark_normal,
        materialMap.side_arrow_right_light_hover,
        materialMap.side_arrow_right_dark_disabled,
      ],
    },
  ];

  const topNav = {
    background: assetMap.top_nav_background,
    logo: assetMap.logo_thorns_tavern_small,
    bell: assetMap.icon_notification_bell_line,
    cart: assetMap.icon_cart_line,
    avatar: assetMap.icon_user_avatar_placeholder,
  };

  const statusBar = {
    bar: assetMap.status_bar_with_coin_left,
    badge: assetMap.icon_coin_badge_small,
  };

  const metricIcons = {
    heartIdle: assetMap.icon_heart_gray_medium,
    heartActive: assetMap.icon_heart_orange_small,
    starIdle: assetMap.icon_star_gray_small,
    starActive: assetMap.icon_star_gold_small,
  };

  const stateBoardGroups = createStateBoardGroups(
    (label) => assetMap[label] ?? "",
  );

  return (
    <ComponentLabDashboard
      summary={{
        uniqueFiles: summary.unique_files_kept,
        duplicatesRemoved: summary.duplicates_removed,
        categories: summary.categories,
      }}
      showcaseItems={showcaseItems}
      topNav={topNav}
      statusBar={statusBar}
      metricIcons={metricIcons}
      borderPresets={{
        orangeMedium: assetMap.button_orange_medium_state_01,
        purpleMedium: assetMap.button_purple_medium_state_01,
        tabOutline: assetMap.tab_outline_wide_dark,
        tabSelected: assetMap.tab_home_selected_frame,
        sourceBox10: "/source-slices-8/button-box-backup-10.png",
        sourceBox11: "/source-slices-8/button-box-backup-11.png",
        sourceRect36: "/source-slices-8/rectangle-36.png",
      }}
      stateBoardGroups={stateBoardGroups}
    />
  );
}
