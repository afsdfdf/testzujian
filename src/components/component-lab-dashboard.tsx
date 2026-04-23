/* eslint-disable @next/next/no-img-element */
"use client";

import { useMemo, useState } from "react";

import { BorderFrameShowcase } from "@/components/border-frame-showcase";
import { StateBoard } from "@/components/state-board";
import type { StateBoardGroup } from "@/lib/state-board-data";

type ComponentState = "normal" | "hover" | "pressed" | "disabled";

type MaterialAsset = {
  label: string;
  semanticLabel: string;
  src: string;
};

type ShowcaseItem = {
  id: string;
  title: string;
  note: string;
  category: string;
  states?: Partial<Record<ComponentState, string>>;
  materials: MaterialAsset[];
};

type DashboardProps = {
  summary: {
    uniqueFiles: number;
    duplicatesRemoved: number;
    categories: Record<string, number>;
  };
  showcaseItems: ShowcaseItem[];
  topNav: {
    background: string;
    logo: string;
    bell: string;
    cart: string;
    avatar: string;
  };
  statusBar: {
    bar: string;
    badge: string;
  };
  metricIcons: {
    heartIdle: string;
    heartActive: string;
    starIdle: string;
    starActive: string;
  };
  borderPresets: {
    orangeMedium: string;
    purpleMedium: string;
    tabOutline: string;
    tabSelected: string;
    sourceBox10: string;
    sourceBox11: string;
    sourceRect36: string;
  };
  stateBoardGroups: StateBoardGroup[];
};

const stateLabels: Record<ComponentState, string> = {
  normal: "normal",
  hover: "hover",
  pressed: "pressed",
  disabled: "disabled",
};

function resolveStateAsset(
  states: Partial<Record<ComponentState, string>> | undefined,
  state: ComponentState,
) {
  if (!states) return "";
  return states[state] ?? states.normal ?? Object.values(states).find(Boolean) ?? "";
}

function hasState(
  states: Partial<Record<ComponentState, string>> | undefined,
  state: ComponentState,
) {
  return Boolean(states?.[state]);
}

function isRealButtonItem(item: ShowcaseItem) {
  return item.category === "buttons" || item.category === "side_arrows";
}

function AssetStateButton({
  title,
  src,
  currentState,
  targetState,
  onClick,
}: {
  title: string;
  src: string;
  currentState: ComponentState;
  targetState: ComponentState;
  onClick: (state: ComponentState) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onClick(targetState)}
      className={`rounded-xl border px-3 py-3 text-left transition ${
        currentState === targetState
          ? "border-amber-300 bg-[#2b2620]"
          : "border-white/10 bg-[#141414] hover:border-white/25"
      }`}
    >
      <div className="mb-3 flex h-16 items-center justify-center rounded-lg bg-black/30 px-3">
        {src ? (
          <img src={src} alt={title} className="max-h-full max-w-full object-contain" />
        ) : (
          <span className="text-xs text-zinc-500">missing</span>
        )}
      </div>
      <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">{title}</p>
    </button>
  );
}

function InteractiveStatePreview({ item }: { item: ShowcaseItem }) {
  const availableStates = useMemo(() => {
    const order: ComponentState[] = ["normal", "hover", "pressed", "disabled"];
    return order.filter((state) => item.states?.[state]);
  }, [item]);

  const [state, setState] = useState<ComponentState>(availableStates[0] ?? "normal");
  const [clickCount, setClickCount] = useState(0);
  const [lastAction, setLastAction] = useState("ready");
  const currentSrc = resolveStateAsset(item.states, state);
  const buttonDisabled = hasState(item.states, "disabled") && state === "disabled";
  const actionReady = isRealButtonItem(item);

  function resetPreview() {
    setState(availableStates[0] ?? "normal");
    setClickCount(0);
    setLastAction("reset");
  }

  function toggleDisabled() {
    if (!hasState(item.states, "disabled")) return;

    setState((current) => {
      const nextState = current === "disabled" ? availableStates[0] ?? "normal" : "disabled";
      setLastAction(nextState === "disabled" ? "disabled enabled" : "disabled cleared");
      return nextState;
    });
  }

  function commitClick() {
    if (!actionReady || buttonDisabled) return;

    setClickCount((current) => {
      const nextCount = current + 1;
      setLastAction(`click ${nextCount}`);
      return nextCount;
    });

    if (hasState(item.states, "pressed")) {
      setState("pressed");
      window.setTimeout(() => {
        setState(hasState(item.states, "hover") ? "hover" : availableStates[0] ?? "normal");
      }, 140);
      return;
    }

    setState(availableStates[0] ?? "normal");
  }

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
      <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
              Interactive Preview
            </p>
            <h3 className="mt-1 text-lg font-semibold text-white">{item.title}</h3>
          </div>
          <span className="rounded-full border border-amber-300/30 px-3 py-1 text-xs uppercase tracking-[0.2em] text-amber-200">
            {stateLabels[state]}
          </span>
        </div>

        <div className="flex min-h-[250px] items-center justify-center rounded-2xl border border-dashed border-white/10 bg-[#131313] p-8">
          {currentSrc ? (
            <button
              type="button"
              disabled={buttonDisabled}
              aria-pressed={state === "pressed"}
              className={`transition-transform duration-150 active:scale-[0.98] ${
                buttonDisabled
                  ? "cursor-not-allowed opacity-75"
                  : "cursor-pointer hover:scale-[1.02]"
              }`}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse" && hasState(item.states, "hover") && !buttonDisabled) {
                  setState("hover");
                  setLastAction("hover");
                }
              }}
              onPointerLeave={(event) => {
                if (event.pointerType === "mouse" && hasState(item.states, "normal") && !buttonDisabled) {
                  setState("normal");
                  setLastAction("leave");
                }
              }}
              onPointerDown={() => {
                if (hasState(item.states, "pressed") && !buttonDisabled) {
                  setState("pressed");
                  setLastAction("press");
                }
              }}
              onPointerUp={(event) => {
                if (event.pointerType === "mouse" && !buttonDisabled) {
                  setState(hasState(item.states, "hover") ? "hover" : availableStates[0] ?? "normal");
                  setLastAction("release");
                }
              }}
              onClick={commitClick}
            >
              <img
                src={currentSrc}
                alt={`${item.title} ${state}`}
                className="max-h-[180px] max-w-full object-contain"
              />
            </button>
          ) : (
            <div className="text-sm text-zinc-500">No preview asset</div>
          )}
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_auto]">
          <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-zinc-300">
            <div className="text-xs uppercase tracking-[0.18em] text-zinc-500">Action Result</div>
            <div className="mt-2 font-medium text-white">
              {actionReady
                ? buttonDisabled
                  ? "Disabled state is active"
                  : `Triggered ${clickCount} time${clickCount === 1 ? "" : "s"}`
                : "Preview-only asset shell"}
            </div>
            <div className="mt-1 text-zinc-500">Last event: {lastAction}</div>
          </div>
          {hasState(item.states, "disabled") ? (
            <button
              type="button"
              onClick={toggleDisabled}
              className="rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-300 transition hover:border-white/20"
            >
              {buttonDisabled ? "Enable" : "Disable"}
            </button>
          ) : null}
          <button
            type="button"
            onClick={resetPreview}
            className="rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-300 transition hover:border-white/20"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="grid gap-3">
        {availableStates.map((targetState) => (
          <AssetStateButton
            key={targetState}
            title={targetState}
            src={resolveStateAsset(item.states, targetState)}
            currentState={state}
            targetState={targetState}
            onClick={setState}
          />
        ))}
      </div>
    </div>
  );
}

function MaterialsPanel({ materials }: { materials: MaterialAsset[] }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#111111] p-5">
      <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">Materials</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
        {materials.map((material) => (
          <div
            key={material.semanticLabel}
            className="rounded-xl border border-white/10 bg-black/30 p-3"
          >
            <div className="flex h-20 items-center justify-center rounded-lg bg-[#171717] p-2">
              <img
                src={material.src}
                alt={material.label}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <p className="mt-3 text-sm font-medium text-zinc-200">{material.label}</p>
            <p className="mt-1 text-xs text-zinc-500">{material.semanticLabel}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TopNavAssembly({
  background,
  logo,
  bell,
  cart,
  avatar,
}: DashboardProps["topNav"]) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0b]">
      <img src={background} alt="top nav background" className="h-16 w-full object-cover" />
      <div className="absolute inset-0 flex items-center justify-between px-5">
        <img src={logo} alt="logo" className="h-8 w-auto object-contain" />
        <div className="flex items-center gap-4">
          <img src={bell} alt="bell" className="h-6 w-6 object-contain" />
          <img src={cart} alt="cart" className="h-6 w-6 object-contain" />
          <div className="rounded-full border border-amber-300/30 p-1">
            <img src={avatar} alt="avatar" className="h-8 w-8 object-contain" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusAssembly({
  statusBar,
  metricIcons,
}: Pick<DashboardProps, "statusBar" | "metricIcons">) {
  const [liked, setLiked] = useState(false);
  const [starred, setStarred] = useState(false);

  return (
    <div className="grid gap-4 lg:grid-cols-[360px_minmax(0,1fr)]">
      <div className="rounded-2xl border border-white/10 bg-[#0d0d0d] p-5">
        <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
          Combined Status Bar
        </p>
        <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/8 bg-[#111111] px-4 py-4">
          <div className="relative h-11 w-[170px] shrink-0">
            <img
              src={statusBar.bar}
              alt="status bar"
              className="absolute inset-0 h-full w-full object-contain"
            />
            <img
              src={statusBar.badge}
              alt="coin badge"
              className="absolute -left-1 top-1/2 h-11 w-11 -translate-y-1/2 object-contain"
            />
            <span className="absolute inset-y-0 left-14 flex items-center text-lg font-semibold text-white">
              560
            </span>
          </div>
          <div className="h-8 w-px bg-white/10" />
          <button
            type="button"
            aria-pressed={liked}
            onClick={() => setLiked((value) => !value)}
            className={`flex items-center gap-2 rounded-lg px-2 py-1 text-sm transition ${
              liked ? "bg-white/10 text-white" : "text-zinc-300 hover:bg-white/5"
            }`}
          >
            <img
              src={liked ? metricIcons.heartActive : metricIcons.heartIdle}
              alt="heart"
              className="h-5 w-5 object-contain"
            />
            <span>{liked ? 57 : 56}</span>
          </button>
          <button
            type="button"
            aria-pressed={starred}
            onClick={() => setStarred((value) => !value)}
            className={`flex items-center gap-2 rounded-lg px-2 py-1 text-sm transition ${
              starred ? "bg-white/10 text-white" : "text-zinc-300 hover:bg-white/5"
            }`}
          >
            <img
              src={starred ? metricIcons.starActive : metricIcons.starIdle}
              alt="star"
              className="h-5 w-5 object-contain"
            />
            <span>{starred ? 268 : 267}</span>
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#101010] p-5">
        <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
          Interaction Notes
        </p>
        <div className="mt-4 grid gap-3 text-sm text-zinc-300 md:grid-cols-3">
          <div className="rounded-xl bg-black/30 p-4">
            Real buttons now keep a visible action result instead of only swapping a static image.
          </div>
          <div className="rounded-xl bg-black/30 p-4">
            Like and star are real toggles with count feedback, so the user can verify component behavior directly.
          </div>
          <div className="rounded-xl bg-black/30 p-4">
            The materials panel stays read-only and shows the exact source slices behind the current component.
          </div>
        </div>
      </div>
    </div>
  );
}

export function ComponentLabDashboard({
  summary,
  showcaseItems,
  topNav,
  statusBar,
  metricIcons,
  borderPresets,
  stateBoardGroups,
}: DashboardProps) {
  const [selectedId, setSelectedId] = useState(showcaseItems[0]?.id ?? "");
  const selectedItem =
    showcaseItems.find((item) => item.id === selectedId) ?? showcaseItems[0];

  const categoryRows = Object.entries(summary.categories);

  return (
    <main className="min-h-screen bg-[#1a1a1a] p-4 text-zinc-100 md:p-6">
      <div className="mx-auto flex w-full max-w-[1720px] flex-col gap-4">
        <section className="rounded-[28px] border border-white/10 bg-[#0f0f0f] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.3)] md:p-5">
          <div className="grid gap-4 xl:grid-cols-[280px_minmax(0,1fr)]">
            <div className="rounded-2xl border border-white/8 bg-[#141414] p-5">
              <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
                Assets Index
              </p>
              <h1 className="mt-2 text-2xl font-semibold text-white">
                Component Test Page
              </h1>
              <p className="mt-3 text-sm leading-6 text-zinc-400">
                Built from the local asset bundle and your reference screenshots.
                The goal here is real component verification, not decorative mock effects.
              </p>

              <div className="mt-5 grid gap-3">
                <div className="rounded-xl bg-black/30 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                    Kept
                  </p>
                  <p className="mt-2 text-2xl font-semibold">{summary.uniqueFiles}</p>
                </div>
                <div className="rounded-xl bg-black/30 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                    Duplicates Removed
                  </p>
                  <p className="mt-2 text-2xl font-semibold">
                    {summary.duplicatesRemoved}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2">
                {showcaseItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selectedItem.id === item.id}
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full rounded-xl border px-4 py-3 text-left transition ${
                      selectedItem.id === item.id
                        ? "border-amber-300 bg-[#2a251f]"
                        : "border-white/10 bg-[#101010] hover:border-white/20"
                    }`}
                  >
                    <p className="text-sm font-medium text-white">{item.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">
                      {item.category}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-[24px] border border-white/8 bg-[#111111] p-4 md:p-5">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
                    16:9 Workspace
                  </p>
                  <h2 className="mt-1 text-xl font-semibold text-white">
                    {selectedItem.title}
                  </h2>
                  <p className="mt-2 text-sm text-zinc-400">{selectedItem.note}</p>
                </div>
                <div className="hidden gap-2 md:flex">
                  {categoryRows.map(([category, count]) => (
                    <span
                      key={category}
                      className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-zinc-400"
                    >
                      {category} {count}
                    </span>
                  ))}
                </div>
              </div>

              <div className="aspect-video w-full overflow-auto rounded-[24px] border border-white/8 bg-[linear-gradient(180deg,#1a1a1a_0%,#141414_100%)] p-4">
                <div className="grid min-h-full gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
                  <div className="space-y-4">
                    <TopNavAssembly {...topNav} />
                    <InteractiveStatePreview key={selectedItem.id} item={selectedItem} />
                    <StatusAssembly statusBar={statusBar} metricIcons={metricIcons} />
                  </div>

                  <MaterialsPanel materials={selectedItem.materials} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[28px] border border-white/10 bg-[#0f0f0f] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.24)] md:p-5">
          <div className="mb-4">
            <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">
              Component Inventory
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-white">
              All Component Groups
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Grouped from the current project asset bundle so each reusable shell can be inspected by state and by material composition.
            </p>
          </div>
          <StateBoard groups={stateBoardGroups} />
        </section>

        <BorderFrameShowcase presets={borderPresets} />
      </div>
    </main>
  );
}
