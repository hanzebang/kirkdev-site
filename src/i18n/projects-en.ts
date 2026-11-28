import type { Locale } from '../i18n/ui';

export interface LocalizedProjectFields {
  tagline: string;
  description: string;
  highlights: string[];
  features: { title: string; description: string }[];
  screenshots: { title: string; caption: string }[];
  installSteps: string[];
  privacy: {
    summary: string;
    dataCollection: string;
    localStorage: string;
    permissions: { name: string; reason: string }[];
    thirdParty: string;
  };
}

export const projectEnTranslations: Record<string, LocalizedProjectFields> = {
  'google-ai-hub': {
    tagline: 'Unified Google AI subscription benefits & quota dashboard for Chrome.',
    description:
      'Google AI Hub is an open-source, local-first Chrome Manifest V3 extension. Reusing your existing Chrome Google session with zero credentials entered, it gathers your Google One, AI Studio / Cloud credits, Flow, Colab, Gemini, NotebookLM, and Antigravity quotas into one clean dashboard—entirely on your device.',
    highlights: ['8 Quota Cards', 'Auto Plan Detection', 'Zero Data Upload'],
    features: [
      {
        title: 'Automatic Plan Detection',
        description:
          'Detects your Free, AI Plus, AI Pro, or AI Ultra (5x / 20x) tier and billing reset date automatically from one.google.com, with manual calibration fallback.',
      },
      {
        title: '8-Card Ecosystem Dashboard',
        description:
          'Tracks Google One storage, Cloud credits, Flow points, Colab Compute Units, Gemini, NotebookLM, Antigravity quotas, and perks in one sortable view.',
      },
      {
        title: 'One-Click & Low-Frequency Sync',
        description:
          'Supports one-click silent sync and optional hourly background refreshes via chrome.alarms, plus passive cache updates while you browse Google sites.',
      },
      {
        title: 'Zero Credentials, Zero Uploads',
        description:
          'Never asks for passwords or API keys, requests no cookies permission, and includes no third-party analytics. All cached data stays in local storage.',
      },
    ],
    screenshots: [
      {
        title: 'Unified Quota & Tier Dashboard',
        caption: 'Monitor all 8 Google AI benefit cards, reset countdowns, and monthly reminders.',
      },
      {
        title: 'Calibration & Local JSON Backup',
        caption: 'Supports light/dark themes, manual per-card calibration, and local JSON export/import.',
      },
    ],
    installSteps: [
      'Download google-ai-hub-chrome.zip from GitHub Releases and unzip it, or clone the repo and run pnpm install && pnpm build.',
      'Open chrome://extensions/ in Chrome and enable "Developer mode" in the top right.',
      'Click "Load unpacked" and select the extracted folder (or dist/ directory).',
      'Click the Google AI Hub toolbar icon to trigger your first one-click sync.',
    ],
    privacy: {
      summary:
        'Google AI Hub follows strict zero-credential, minimal-permission, and local-only principles. It operates no remote data collection servers and never sells or shares user data.',
      dataCollection:
        'The extension never asks for Google passwords or API keys, requests no cookies permission, and collects no personal data or browsing history. Syncing only reads visible quota text from whitelisted official Google pages locally inside your browser.',
      localStorage:
        'All cached quotas, theme preferences, card ordering, and personal notes are stored exclusively in chrome.storage.local. Removing the extension or clicking Clear Cache deletes all stored data immediately.',
      permissions: [
        {
          name: 'storage',
          reason: 'Saves cached quota values, UI preferences, and card ordering locally in chrome.storage.local.',
        },
        {
          name: 'tabs',
          reason: 'Reuses a single background tab during sync and opens official Google service pages when clicked; never reads unrelated tabs.',
        },
        {
          name: 'alarms',
          reason: 'Enables optional low-frequency background refreshes (minimum 1-hour interval, can be disabled anytime).',
        },
      ],
      thirdParty:
        'No third-party ad SDKs, analytics scripts, or trackers are included. Visiting official Google pages via shortcuts is governed by Google’s privacy policy.',
    },
  },
  screenshot: {
    tagline: 'Native macOS screenshot tool with scrolling capture, GIF, and annotation.',
    description:
      'Screenshot is a fast, native macOS 14+ capture utility. Draw one selection to take region screenshots, stitch scrolling captures, record GIFs, annotate in-place, pin floating references, and extract text locally—with optional AI translation and image analysis only when you explicitly confirm.',
    highlights: ['⌘⇧2 In-Place Annotate', 'Scrolling & GIF', 'Local OCR'],
    features: [
      {
        title: 'One Selection, Every Capture Mode',
        description:
          'Hover to pre-select windows or drag freely, then switch straight into annotation, scrolling capture, GIF recording (up to 10 fps / 60s), or floating pin.',
      },
      {
        title: 'Smart Scrolling Capture',
        description:
          'Scroll manually to auto-stitch long pages with deduplication; fixed headers and footers are preserved cleanly once with live preview and undo.',
      },
      {
        title: 'Polished In-Place Annotation',
        description:
          'Arrows, rectangles, ovals, solid redaction, and re-editable text with corner scaling, rotation handles, font size, and opacity controls.',
      },
      {
        title: 'Local OCR, Translation & Optional AI',
        description:
          'Offline on-device text recognition and Apple Translation (macOS 15+) with hover-linked sentence highlighting; AI features only send data after explicit confirmation.',
      },
    ],
    screenshots: [
      {
        title: 'In-Place Annotation & Unified Toolbar',
        caption: 'Capture, annotate, stitch scrolling pages, record GIFs, and pin references from one selection.',
      },
      {
        title: 'Text Extraction & Linked Translation',
        caption: 'Hover source or translated sentences for linked highlighting, powered by local OCR.',
      },
    ],
    installSteps: [
      'Requires macOS 14+ (Apple Silicon / Intel). Download the latest DMG from GitHub Releases or the project website.',
      'Drag Screenshot.app into Applications. Since builds are not notarized with a paid Developer ID, allow opening via System Settings → Privacy & Security if prompted.',
      'Grant Screen Recording permission on first capture (no Accessibility or Microphone permission required).',
      'Press ⌘⇧2 to capture or ⌘⇧7 to start a scrolling screenshot.',
    ],
    privacy: {
      summary:
        'Screenshot is local-first: region capture, scrolling stitching, GIF recording, annotation, and OCR run entirely offline on your Mac with no account or telemetry.',
      dataCollection:
        'The app never collects or uploads screenshots or recognized text. Data is only sent to your chosen AI provider when you explicitly trigger AI Translation or confirm an AI Image Analysis request.',
      localStorage:
        'Preferences and shortcuts are stored locally in macOS user defaults; optional API keys are stored securely in macOS Keychain.',
      permissions: [
        {
          name: 'Screen Recording',
          reason: 'Required to capture your selected screen region, scrolling pages, and GIF recordings. Accessibility and Microphone permissions are not requested.',
        },
      ],
      thirdParty:
        'Contains no analytics or advertising SDKs. Optional external AI providers follow their respective privacy policies when explicitly invoked.',
    },
  },
  hotkey: {
    tagline: 'Native macOS global hotkeys for launching, focusing, and hiding apps.',
    description:
      'Hotkey is a lightweight, extensible macOS menu bar utility for binding global shortcuts to apps—launch if closed, focus if in background, hide if already frontmost. Built with a native plugin architecture including an official selection-translation plugin.',
    highlights: ['⌘⌥ App Switcher', 'Native Plugins', 'Selection Translate'],
    features: [
      {
        title: 'Launch, Focus & Hide with One Key',
        description:
          'Bind global shortcuts (recommended ⌘⌥ prefix) to any app: opens when closed, brings to front when backgrounded, hides when pressed again.',
      },
      {
        title: 'Conflict Detection & Config Backup',
        description:
          'Detects duplicate bindings, system shortcuts, and registration conflicts; supports config import/export and automatic fallback to the last valid config.',
      },
      {
        title: 'Extensible Native Plugin Framework',
        description:
          'Install official plugins such as macOS 15+ selection translation (Apple Translation + optional AI translation); disabling a plugin cleanly stops its process.',
      },
      {
        title: 'Sanitized Local Diagnostics',
        description:
          'Powered by KirkLogging to filter and export local JSON diagnostic logs without ever recording user text, translations, or credentials.',
      },
    ],
    screenshots: [
      {
        title: 'Menu Bar & Shortcut Manager',
        caption: 'Bind apps to global shortcuts with instant conflict detection and local config backup.',
      },
      {
        title: 'Official Selection Translation Popover',
        caption: 'Translate selected text across apps with on-device Apple Translation and linked highlighting.',
      },
    ],
    installSteps: [
      'Requires macOS 14+ (macOS 15+ for the translation plugin). Download the latest release from GitHub Releases or the website.',
      'Move Hotkey.app to Applications and click the ⌘ menu bar icon to open Settings.',
      'Add your favorite apps and record global shortcuts (e.g., ⌘⌥B) to toggle them instantly.',
      'Optionally install the official translation plugin under Settings → Plugins.',
    ],
    privacy: {
      summary:
        'All Hotkey configurations, plugin states, and diagnostic logs remain strictly on your Mac with zero background telemetry.',
      dataCollection:
        'The app never collects keystrokes, app usage habits, or translated text. Selection translation uses on-device Apple Translation by default and only contacts an external AI service when you explicitly click AI Translate.',
      localStorage:
        'Configs are stored in ~/Library/Application Support/Hotkey/ and optional API keys are kept in macOS Keychain.',
      permissions: [
        {
          name: 'Accessibility (Optional, Translation Plugin Only)',
          reason: 'Core app switching requires no Accessibility or Screen Recording access; Accessibility is only requested if you enable selection reading in the translation plugin.',
        },
      ],
      thirdParty:
        'No analytics or tracking SDKs. Network access occurs only when you manually click "Check for Updates…" against GitHub Releases.',
    },
  },
  clipboard: {
    tagline: 'Native macOS menu bar clipboard history and long-term favorites.',
    description:
      'Clipboard is a keyboard-first macOS menu bar clipboard manager supporting plain text, URLs, and images with an independent Favorites collection. Automatically skips concealed/transient sensitive items and stores everything strictly offline on your Mac.',
    highlights: ['Text / Links / Images', '⌘P Pin Window', 'Skips Sensitive Data'],
    features: [
      {
        title: 'Text, Links & Image History',
        description:
          'Automatically captures plain text, URLs, and PNG/JPEG/HEIC/GIF/WebP/TIFF images with deduplication and configurable 10–500 item capacity.',
      },
      {
        title: 'Keyboard-First & Pinnable Panel',
        description:
          'Navigate with arrow keys, press Return to copy, ⌘1/⌘2 to switch Recent/Favorites, ⌘D to star, ⌘P to pin the floating panel, and search in real time.',
      },
      {
        title: 'Independent Long-Term Favorites',
        description:
          'Star frequent snippets or images with custom names; favorites persist across restarts and are unaffected when history rotates or clears.',
      },
      {
        title: 'Sensitive Item Filtering & Offline Privacy',
        description:
          'Skips Concealed, Transient, and AutoGenerated pasteboard types automatically, includes a Pause Recording toggle, and works completely offline.',
      },
    ],
    screenshots: [
      {
        title: 'Recent History & Instant Search',
        caption: 'Draggable, resizable, pinnable native menu bar panel built for keyboard-first speed.',
      },
      {
        title: 'Favorites & Privacy Controls',
        caption: 'Manage long-term favorites, pause capture anytime, and inspect macOS 15.4+ pasteboard access.',
      },
    ],
    installSteps: [
      'Requires macOS 14+. Download the latest DMG from GitHub Releases or the website and drag Clipboard.app to Applications.',
      'If macOS prompts on first launch, allow it via System Settings → Privacy & Security → Open Anyway.',
      'Access history directly from the menu bar, or pair with Hotkey to bind a global toggle shortcut.',
      'Use "Check for Updates…" in the menu bar for SHA-256 and publisher-certificate verified updates.',
    ],
    privacy: {
      summary:
        'Clipboard stores all history, favorites, and image caches strictly on your local Mac—no cloud sync, no telemetry, no analytics.',
      dataCollection:
        'Clipboard content is never transmitted over the network. Items marked ConcealedType, TransientType, or AutoGeneratedType are skipped automatically, and recording can be paused at any time.',
      localStorage:
        'History and favorites stay in your local app support directory; diagnostic logs are off by default in release builds and never log clipboard text, URLs, or images.',
      permissions: [
        {
          name: 'Pasteboard Access (NSPasteboard)',
          reason: 'Used exclusively to observe and locally cache copied text, links, and images for quick recall.',
        },
      ],
      thirdParty:
        'Completely offline during normal use. Connects to GitHub Releases only when you manually trigger "Check for Updates…".',
    },
  },
  'pkg-logging': {
    tagline: 'Structured local diagnostic logging Swift Package for macOS 14+.',
    description:
      'KirkLogging (kirktools/pkg-logging) is the shared local diagnostic logging Swift Package powering kirktools macOS apps. Backed by CocoaLumberjack for async file writing and rotation, it enforces strict sanitized field boundaries and JSON export filtering.',
    highlights: ['Sanitized Fields', 'Auto Rotation', 'JSON Export'],
    features: [
      {
        title: 'Channel & Role Isolation',
        description:
          'Isolates logs under ~/Library/Logs/<app>/<channel>/<role>/ while correlating host and plugin events via random operationIDs.',
      },
      {
        title: 'Automatic Rotation & Backpressure',
        description:
          'Rotates at ~1 MiB or daily with up to 3 archives; async write queue tracks droppedEvents under heavy load without blocking the main thread.',
      },
      {
        title: 'Filtered JSON Export',
        description:
          'Provides export(to:matching:including:) and clear() APIs to filter logs by time range, module, and severity level.',
      },
      {
        title: 'Privacy-by-Design Boundaries',
        description:
          'Restricts events and error codes to static categories and timings, preventing screenshots, user text, credentials, or personal paths from entering logs.',
      },
    ],
    screenshots: [
      {
        title: 'DiagnosticLog Swift API',
        caption: 'Type-safe local diagnostics API supporting host and plugin operation tracing.',
      },
    ],
    installSteps: [
      'Requires macOS 14+ and Swift 6.0 toolchain.',
      'Add https://github.com/kirktools/pkg-logging.git to your Package.swift dependencies pinned to a SemVer tag.',
      'Import KirkLogging, initialize DiagnosticLog, and call record(_:module:event:).',
      'Run swift test inside the package directory to verify rotation, filtering, and isolation.',
    ],
    privacy: {
      summary:
        'KirkLogging is an offline, local-only Swift Package with zero networking or remote reporting code.',
      dataCollection:
        'Writes only sanitized diagnostic events to the local Logs directory when explicitly enabled by the host app; never logs user text, images, credentials, or paths.',
      localStorage:
        'Files reside in ~/Library/Logs/<app>/<channel>/<role>/ and can be wiped anytime via clear().',
      permissions: [
        {
          name: 'Local Logs Directory Access',
          reason: 'Writes, rotates, and clears local diagnostic log files for the host macOS app.',
        },
      ],
      thirdParty:
        'Depends only on open-source CocoaLumberjack for local file writing and rotation; contains no network or tracking components.',
    },
  },
  'pkg-translation': {
    tagline: 'Shared macOS translation engine and linked bilingual SwiftUI kit.',
    description:
      'KirkTranslation (kirktools/pkg-translation) is the shared Swift Package behind Screenshot and Hotkey, offering both the KirkTranslation engine and KirkTranslationUI components across Apple Translation, ChatGPT auth, and OpenAI-compatible APIs.',
    highlights: ['Apple Translation', 'Linked Bilingual UI', 'Image Analysis'],
    features: [
      {
        title: 'Unified Multi-Engine Adapter',
        description:
          'Bridges Apple on-device Translation (macOS 15+), ChatGPT plan authorization, and OpenAI-compatible APIs with sentence pairing.',
      },
      {
        title: 'Linked Bilingual SwiftUI Component',
        description:
          'KirkTranslationUI renders stacked source and translation panes with text selection, editing, and synchronized hover highlighting.',
      },
      {
        title: 'Explicit-Consent Image Analysis',
        description:
          'Validates PNG payloads and builds provider requests only after the host app obtains explicit user confirmation.',
      },
      {
        title: 'Isolated Host Authorization',
        description:
          'Keeps session files and macOS Keychain entries cleanly scoped per host app and build channel.',
      },
    ],
    screenshots: [
      {
        title: 'KirkTranslationUI Bilingual Pane',
        caption: 'Reusable source/translation view with synchronized sentence hover highlighting.',
      },
    ],
    installSteps: [
      'Requires macOS 14+ deployment target (macOS 15+ for Apple Translation) and Swift 6.0.',
      'Add https://github.com/kirktools/pkg-translation.git to Package.swift pinned to a SemVer tag.',
      'Import KirkTranslation and/or KirkTranslationUI in your target.',
      'Run swift test to execute synthetic response, session, and sentence-pairing tests.',
    ],
    privacy: {
      summary:
        'KirkTranslation is an open-source Swift Package with no built-in telemetry; network requests occur only when the host invokes an external AI provider.',
      dataCollection:
        'Collects no data for the author or third-party analytics. On-device Apple Translation stays offline; external APIs receive only the text or PNG explicitly submitted by the user.',
      localStorage:
        'Sessions and API keys are scoped to each host’s service identifier in local preferences and macOS Keychain.',
      permissions: [
        {
          name: 'Keychain & Network (On-Demand)',
          reason: 'Used only when the host enables external AI translation or image analysis to read credentials and contact the selected endpoint.',
        },
      ],
      thirdParty:
        'No ads or tracking SDKs; external AI endpoints are governed by the respective provider’s terms.',
    },
  },
};

export function localizeProject<T extends { slug: string; screenshots: { title: string; caption: string; src?: string }[]; privacy: { updatedAt: string; contactEmail?: string; summary: string; dataCollection: string; localStorage: string; permissions: { name: string; reason: string }[]; thirdParty: string } }>(
  project: T,
  locale: Locale,
): T {
  if (locale === 'zh') return project;
  const en = projectEnTranslations[project.slug];
  if (!en) return project;
  return {
    ...project,
    tagline: en.tagline,
    description: en.description,
    highlights: en.highlights,
    features: en.features,
    screenshots: project.screenshots.map((shot, idx) => ({
      ...shot,
      title: en.screenshots[idx]?.title ?? shot.title,
      caption: en.screenshots[idx]?.caption ?? shot.caption,
    })),
    installSteps: en.installSteps,
    privacy: {
      ...project.privacy,
      ...en.privacy,
    },
  };
}
