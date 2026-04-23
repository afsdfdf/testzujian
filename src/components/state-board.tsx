/* eslint-disable @next/next/no-img-element */
"use client";

import { useMemo, useState } from "react";

import type { StateBoardGroup } from "@/lib/state-board-data";

function isImageTextTabGroup(group: StateBoardGroup) {
  return group.title === "Tab / Image To 3D vs Text To 3D";
}

function isInteractiveGroup(group: StateBoardGroup) {
  return (
    group.title.startsWith("Button /") ||
    group.title.startsWith("Arrow /") ||
    group.title.startsWith("Tab /")
  );
}

function findStateIndex(group: StateBoardGroup, candidates: string[]) {
  return group.items.findIndex((item) => candidates.includes(item.state));
}

function getDefaultIndex(group: StateBoardGroup) {
  const preferredIndex = findStateIndex(group, [
    "normal",
    "selected",
    "idle",
    "toggle",
    "placeholder",
    "wordmark",
    "coin-badge",
    "price-frame",
    "bell-line",
  ]);

  return preferredIndex >= 0 ? preferredIndex : 0;
}

function CombinedTabPreview({
  group,
  selectedIndex,
  setSelectedIndex,
}: {
  group: StateBoardGroup;
  selectedIndex: number;
  setSelectedIndex: (value: number) => void;
}) {
  const [switchCount, setSwitchCount] = useState(0);

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0e0e0e] p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="text-sm font-medium text-white">Live Preview</div>
        <span className="rounded-full border border-amber-300/30 px-3 py-1 text-xs uppercase tracking-[0.18em] text-amber-100">
          real switch
        </span>
      </div>

      <div className="flex h-[220px] items-center justify-center rounded-xl border border-white/10 bg-[#161616] p-4">
        <div className="inline-flex rounded-[14px] border border-[#f0d298] bg-[#0f0f10] p-1.5 shadow-[0_0_0_1px_rgba(240,210,152,0.15)]">
          {group.items.map((item, index) => (
            <button
              key={`${group.title}-${item.state}-combined`}
              type="button"
              aria-pressed={selectedIndex === index}
              onClick={() => {
                setSelectedIndex(index);
                setSwitchCount((count) => count + 1);
              }}
              className={`flex min-w-[190px] items-center justify-center rounded-[10px] px-4 py-3 transition ${
                selectedIndex === index
                  ? "bg-[#2a2316] shadow-[inset_0_0_0_1px_rgba(240,210,152,0.22)]"
                  : "bg-transparent hover:bg-white/5"
              }`}
            >
              <img
                alt={item.alt}
                className="max-h-[52px] max-w-full object-contain"
                src={item.src}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-zinc-300">
          <div className="text-xs uppercase tracking-[0.16em] text-zinc-500">Action Result</div>
          <div className="mt-2 font-medium text-white">
            Active tab: {selectedIndex === 0 ? "Image To 3D" : "Text To 3D"}
          </div>
          <div className="mt-1 text-zinc-500">Switched {switchCount} times</div>
        </div>
        <button
          type="button"
          onClick={() => {
            setSelectedIndex(0);
            setSwitchCount(0);
          }}
          className="rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-300 transition hover:border-white/20"
        >
          Reset
        </button>
      </div>
      <p className="mt-3 text-xs leading-5 text-zinc-500">{group.note}</p>
    </div>
  );
}

function LivePreview({
  group,
  selectedIndex,
  setSelectedIndex,
}: {
  group: StateBoardGroup;
  selectedIndex: number;
  setSelectedIndex: (value: number) => void;
}) {
  const [clickCount, setClickCount] = useState(0);
  const [lastAction, setLastAction] = useState("ready");

  if (isImageTextTabGroup(group)) {
    return (
      <CombinedTabPreview
        group={group}
        selectedIndex={selectedIndex}
        setSelectedIndex={setSelectedIndex}
      />
    );
  }

  const item = group.items[selectedIndex] ?? group.items[0];
  const defaultIndex = getDefaultIndex(group);
  const hoverIndex = findStateIndex(group, ["hover", "left-hover", "right-hover"]);
  const pushedIndex = findStateIndex(group, ["pushed", "active"]);
  const disabledIndex = findStateIndex(group, ["disabled", "left-disabled", "right-disabled"]);
  const interactive = isInteractiveGroup(group);
  const disabledActive = disabledIndex >= 0 && selectedIndex === disabledIndex;

  function resetPreview() {
    setSelectedIndex(defaultIndex);
    setClickCount(0);
    setLastAction("reset");
  }

  function toggleDisabled() {
    if (disabledIndex < 0) return;

    const nextIndex = selectedIndex === disabledIndex ? defaultIndex : disabledIndex;
    setSelectedIndex(nextIndex);
    setLastAction(nextIndex === disabledIndex ? "disabled enabled" : "disabled cleared");
  }

  function handleClick() {
    if (!interactive || disabledActive) return;

    setClickCount((count) => count + 1);
    setLastAction(`click ${clickCount + 1}`);

    if (pushedIndex >= 0) {
      setSelectedIndex(pushedIndex);
      window.setTimeout(() => {
        setSelectedIndex(hoverIndex >= 0 ? hoverIndex : defaultIndex);
      }, 140);
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0e0e0e] p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="text-sm font-medium text-white">Live Preview</div>
        <span className="rounded-full border border-amber-300/30 px-3 py-1 text-xs uppercase tracking-[0.18em] text-amber-100">
          {interactive ? item.state : "preview"}
        </span>
      </div>

      <div className="flex h-[220px] items-center justify-center rounded-xl border border-white/10 bg-[#161616] p-4">
        {interactive ? (
          <button
            type="button"
            disabled={disabledActive}
            aria-pressed={item.state === "pushed" || item.state === "active"}
            className={`flex items-center justify-center transition duration-150 active:scale-[0.98] ${
              disabledActive ? "cursor-not-allowed opacity-70" : "cursor-pointer hover:scale-[1.02]"
            }`}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse" && hoverIndex >= 0 && !disabledActive) {
                setSelectedIndex(hoverIndex);
                setLastAction("hover");
              }
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse" && !disabledActive) {
                setSelectedIndex(defaultIndex);
                setLastAction("leave");
              }
            }}
            onPointerDown={() => {
              if (pushedIndex >= 0 && !disabledActive) {
                setSelectedIndex(pushedIndex);
                setLastAction("press");
              }
            }}
            onPointerUp={(event) => {
              if (event.pointerType === "mouse" && !disabledActive) {
                setSelectedIndex(hoverIndex >= 0 ? hoverIndex : defaultIndex);
                setLastAction("release");
              }
            }}
            onClick={handleClick}
          >
            <img alt={item.alt} className="max-h-[176px] max-w-full object-contain" src={item.src} />
          </button>
        ) : (
          <div className="flex items-center justify-center">
            <img alt={item.alt} className="max-h-[176px] max-w-full object-contain" src={item.src} />
          </div>
        )}
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-[minmax(0,1fr)_auto_auto]">
        <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-zinc-300">
          <div className="text-xs uppercase tracking-[0.16em] text-zinc-500">Action Result</div>
          <div className="mt-2 font-medium text-white">
            {interactive
              ? disabledActive
                ? "Disabled state is active"
                : `Triggered ${clickCount} time${clickCount === 1 ? "" : "s"}`
              : "Preview-only state group"}
          </div>
          <div className="mt-1 text-zinc-500">Last event: {lastAction}</div>
        </div>
        {interactive && disabledIndex >= 0 ? (
          <button
            type="button"
            onClick={toggleDisabled}
            className="rounded-xl border border-white/10 px-4 py-3 text-sm text-zinc-300 transition hover:border-white/20"
          >
            {disabledActive ? "Enable" : "Disable"}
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
      <p className="mt-3 text-xs leading-5 text-zinc-500">{item.note || group.note}</p>
    </div>
  );
}

function StateStrip({
  group,
  onSelect,
  selectedIndex,
}: {
  group: StateBoardGroup;
  onSelect: (index: number) => void;
  selectedIndex: number;
}) {
  if (isImageTextTabGroup(group)) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#0e0e0e] p-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="text-sm font-medium text-white">Composed States</div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {[0, 1].map((activeIndex) => (
            <button
              key={`${group.title}-composed-${activeIndex}`}
              type="button"
              aria-pressed={selectedIndex === activeIndex}
              onClick={() => onSelect(activeIndex)}
              className={`rounded-xl border p-3 text-left transition ${
                selectedIndex === activeIndex
                  ? "border-amber-300 bg-[#251f19]"
                  : "border-white/10 bg-[#151515] hover:border-white/20"
              }`}
            >
              <div className="mb-2 text-xs uppercase tracking-[0.14em] text-zinc-500">
                {activeIndex === 0 ? "image selected" : "text selected"}
              </div>
              <div className="flex h-[130px] items-center justify-center rounded-lg border border-white/10 bg-[#101010] p-3">
                <div className="inline-flex rounded-[12px] border border-[#f0d298] bg-[#0f0f10] p-1">
                  {group.items.map((item, index) => (
                    <div
                      key={`${group.title}-${item.state}-${activeIndex}`}
                      className={`flex min-w-[120px] items-center justify-center rounded-[8px] px-3 py-2 ${
                        index === activeIndex ? "bg-[#2a2316]" : ""
                      }`}
                    >
                      <img
                        alt={item.alt}
                        className="max-h-[34px] max-w-full object-contain"
                        src={item.src}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0e0e0e] p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="text-sm font-medium text-white">All States</div>
      </div>

      <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-4">
        {group.items.map((item, index) => (
          <button
            key={`${group.title}-${item.state}`}
            type="button"
            aria-pressed={selectedIndex === index}
            onClick={() => onSelect(index)}
            className={`rounded-xl border p-3 text-left transition ${
              selectedIndex === index
                ? "border-amber-300 bg-[#251f19]"
                : "border-white/10 bg-[#151515] hover:border-white/20"
            }`}
          >
            <div className="mb-2 text-xs uppercase tracking-[0.14em] text-zinc-500">
              {item.state}
            </div>
            <div className="flex h-[130px] items-center justify-center rounded-lg border border-white/10 bg-[#101010] p-2">
              <img alt={item.alt} className="max-h-[110px] max-w-full object-contain" src={item.src} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function ComponentBoard({ group }: { group: StateBoardGroup }) {
  const [selectedIndex, setSelectedIndex] = useState(getDefaultIndex(group));

  return (
    <section className="space-y-3 rounded-[24px] border border-white/10 bg-[#111111] p-4">
      <div>
        <h3 className="text-lg font-semibold text-white">{group.title}</h3>
        <p className="mt-1 text-sm text-zinc-500">{group.note}</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-[360px_minmax(0,1fr)]">
        <LivePreview group={group} selectedIndex={selectedIndex} setSelectedIndex={setSelectedIndex} />
        <StateStrip group={group} onSelect={setSelectedIndex} selectedIndex={selectedIndex} />
      </div>
    </section>
  );
}

export function StateBoard({ groups }: { groups: StateBoardGroup[] }) {
  const groupedSections = useMemo(
    () => [
      {
        groups: groups.filter((item) => item.title.startsWith("Button /")),
        title: "Button Component Shell",
      },
      {
        groups: groups.filter((item) => item.title.startsWith("Arrow /")),
        title: "Arrow Component Shell",
      },
      {
        groups: groups.filter((item) => item.title.startsWith("Tab /")),
        title: "Tab Component Shell",
      },
      {
        groups: groups.filter((item) => item.title.startsWith("Metric /")),
        title: "Metric Component Shell",
      },
      {
        groups: groups.filter((item) => item.title.startsWith("Nav /")),
        title: "Navigation Component Shell",
      },
      {
        groups: groups.filter((item) => item.title.startsWith("Panel /")),
        title: "Panel Component Shell",
      },
      {
        groups: groups.filter((item) => item.title.startsWith("Input /")),
        title: "Input Component Shell",
      },
      {
        groups: groups.filter((item) => item.title.startsWith("Utility /")),
        title: "Utility Component Shell",
      },
      {
        groups: groups.filter(
          (item) => item.title.startsWith("Avatar /") || item.title.startsWith("Ribbon /"),
        ),
        title: "Avatar / Ribbon Shell",
      },
    ],
    [groups],
  );

  return (
    <div className="space-y-6">
      {groupedSections.map((section) =>
        section.groups.length ? (
          <section key={section.title} className="space-y-3">
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-semibold text-white">{section.title}</h2>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-zinc-500">
                {section.groups.length} groups
              </span>
            </div>
            <div className="space-y-4">
              {section.groups.map((group) => (
                <ComponentBoard key={group.title} group={group} />
              ))}
            </div>
          </section>
        ) : null,
      )}
    </div>
  );
}
