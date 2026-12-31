import { AIBranchDemo } from "@/components/smoothui/ai-branch/ai-branch-demo";
import AgentAvatars from "@/components/smoothui/agent-avatar/agent-avatars";
import { AnimatedAvatarGroupDemo } from "@/components/smoothui/animated-avatar-group/animated-avatar-group-demo";
import AnimatedFileUploadDemo from "@/components/smoothui/animated-file-upload/animated-file-upload-demo";
import { AnimatedOTPInputDemo } from "@/components/smoothui/animated-o-t-p-input/animated-o-t-p-input-demo";
import { AnimatedProgressBarDemo } from "@/components/smoothui/animated-progress-bar/animated-progress-bar-demo";
import { AnimatedStepperDemo } from "@/components/smoothui/animated-stepper/animated-stepper-demo";
import { AnimatedTagsDemo } from "@/components/smoothui/animated-tags/animated-tags-demo";
import AnimatedToggleDemo from "@/components/smoothui/animated-toggle/animated-toggle-demo";
import AnimatedTooltipDemo from "@/components/smoothui/animated-tooltip/animated-tooltip-demo";
import { AppDownloadStackDemo } from "@/components/smoothui/app-download-stack/app-download-stack-demo";
import AppleInvitesDemo from "@/components/smoothui/apple-invites/apple-invites-demo";
import { BasicAccordion } from "@/components/smoothui/basic-accordion";
import { BasicDropdownDemo } from "@/components/smoothui/basic-dropdown/basic-dropdown-demo";
import { BasicModalDemo } from "@/components/smoothui/basic-modal/basic-modal-demo";
import CheckboxDemo from "@/components/smoothui/checkbox/checkbox-demo";
import ClipCornersButtonDemo from "@/components/smoothui/clip-corners-button/clip-corners-button-demo";
import CountBadgeDemo from "@/components/smoothui/count-badge/count-badge-demo";
import { CursorFollowDemo } from "@/components/smoothui/cursor-follow/cursor-follow-demo";
import CountryPickerDemo from "@/components/smoothui/country-picker/country-picker-demo";
import ComboboxDemo from "@/components/smoothui/combobox/combobox-demo";
import DigitRollDemo from "@/components/smoothui/digit-roll/digit-roll-demo";
import { DialogDemo } from "@/components/smoothui/dialog/dialog-demo";
import { DynamicIslandDemo } from "@/components/smoothui/dynamic-island/dynamic-island-demo";
import { ExposureSliderDemo } from "@/components/smoothui/exposure-slider/exposure-slider-demo";
import { FigmaCommentDemo } from "@/components/smoothui/figma-comment/figma-comment-demo";
import { GitHubStarsAnimationDemo } from "@/components/smoothui/github-stars-animation/github-stars-animation-demo";
import GlowHoverCardDemo from "@/components/smoothui/glow-hover-card/glow-hover-card-demo";
import { GridLoaderDemo } from "@/components/smoothui/grid-loader/grid-loader-demo";
import { InfiniteSliderDemo } from "@/components/smoothui/infinite-slider/infinite-slider-demo";
import { InteractiveImageSelectorDemo } from "@/components/smoothui/interactive-image-selector/interactive-image-selector-demo";
import { JobListingComponentDemo } from "@/components/smoothui/job-listing-component/job-listing-component-demo";
import { NumberFlowDemo } from "@/components/smoothui/number-flow/number-flow-demo";
import { PowerOffSlideDemo } from "@/components/smoothui/power-off-slide/power-off-slide-demo";
import { PriceFlowDemo } from "@/components/smoothui/price-flow/price-flow-demo";
import { ProductCardDemo } from "@/components/smoothui/product-card/product-card-demo";
import { ReviewsCarouselDemo } from "@/components/smoothui/reviews-carousel/reviews-carousel-demo";
import { RichPopoverDemo } from "@/components/smoothui/rich-popover/rich-popover-demo";
import SelectDemo from "@/components/smoothui/select/select-demo";
import { SiriOrbDemo } from "@/components/smoothui/siri-orb/siri-orb-demo";
import { ScrambleHoverDemo } from "@/components/smoothui/scramble-hover/scramble-hover-demo";
import { SwitchboardCardDemo } from "@/components/smoothui/switchboard-card/switchboard-card-demo";
import { TypewriterTextDemo } from "@/components/smoothui/typewriter-text/typewriter-text-demo";
import type { ComponentType } from "react";

export const components: {
  title: string;
  Component: ComponentType;
  url: string;
  columnSpan?: 1 | 2;
}[] = [
  {
    title: "AI Branch",
    Component: AIBranchDemo,
    url: "https://smoothui.dev/docs/components/ai-branch",
  },
  {
    title: "Animated Avatar Group",
    Component: AnimatedAvatarGroupDemo,
    url: "https://smoothui.dev/docs/components/animated-avatar-group",
  },
  {
    title: "Animated File Upload",
    Component: AnimatedFileUploadDemo,
    url: "https://smoothui.dev/docs/components/animated-file-upload",
  },
  {
    title: "Animated OTP Input",
    Component: AnimatedOTPInputDemo,
    url: "https://smoothui.dev/docs/components/animated-o-t-p-input",
  },
  {
    title: "Animated Progress Bar",
    Component: AnimatedProgressBarDemo,
    url: "https://smoothui.dev/docs/components/animated-progress-bar",
  },
  {
    title: "Animated Stepper",
    Component: AnimatedStepperDemo,
    url: "https://smoothui.dev/docs/components/animated-stepper",
    columnSpan: 2,
  },
  {
    title: "Animated Tags",
    Component: AnimatedTagsDemo,
    url: "https://smoothui.dev/docs/components/animated-tags",
  },
  {
    title: "Animated Toggle",
    Component: AnimatedToggleDemo,
    url: "https://smoothui.dev/docs/components/animated-toggle",
  },
  {
    title: "Animated Tooltip",
    Component: AnimatedTooltipDemo,
    url: "https://smoothui.dev/docs/components/animated-tooltip",
  },
  {
    title: "App Download Stack",
    Component: AppDownloadStackDemo,
    url: "https://smoothui.dev/docs/components/app-download-stack",
  },
  {
    title: "Apple Invites",
    Component: AppleInvitesDemo,
    url: "https://smoothui.dev/docs/components/apple-invites",
    columnSpan: 2,
  },
  {
    title: "Basic Accordion",
    Component: BasicAccordion,
    url: "https://smoothui.dev/docs/components/accordion",
  },
  {
    title: "Basic Dropdown",
    Component: BasicDropdownDemo,
    url: "https://smoothui.dev/docs/components/basic-dropdown",
  },
  {
    title: "Basic Modal",
    Component: BasicModalDemo,
    url: "https://smoothui.dev/docs/components/basic-modal",
  },
  {
    title: "Agent Avatar",
    Component: AgentAvatars,
    url: "https://smoothui.dev/docs/components/agent-avatar",
  },
  {
    title: "Checkbox",
    Component: CheckboxDemo,
    url: "https://smoothui.dev/docs/primitives/checkbox",
  },
  {
    title: "Clip Corners Button",
    Component: ClipCornersButtonDemo,
    url: "https://smoothui.dev/docs/components/clip-corners-button",
  },
  {
    title: "Count Badge",
    Component: CountBadgeDemo,
    url: "https://smoothui.dev/docs/components/count-badge",
  },
  {
    title: "Cursor Follow",
    Component: CursorFollowDemo,
    url: "https://smoothui.dev/docs/components/cursor-follow",
  },
  {
    title: "Country Picker",
    Component: CountryPickerDemo,
    url: "https://smoothui.dev/docs/components/country-picker",
  },
  {
    title: "Combobox",
    Component: ComboboxDemo,
    url: "https://smoothui.dev/docs/primitives/combobox",
  },
  {
    title: "Digit Roll",
    Component: DigitRollDemo,
    url: "https://smoothui.dev/docs/components/digit-roll",
  },
  {
    title: "Dialog",
    Component: DialogDemo,
    url: "https://smoothui.dev/docs/primitives/dialog",
  },
  {
    title: "Dynamic Island",
    Component: DynamicIslandDemo,
    url: "https://smoothui.dev/docs/components/dynamic-island",
  },
  {
    title: "Exposure Slider",
    Component: ExposureSliderDemo,
    url: "https://smoothui.dev/docs/components/exposure-slider",
  },
  {
    title: "Figma Comment",
    Component: FigmaCommentDemo,
    url: "https://smoothui.dev/docs/components/figma-comment",
  },
  {
    title: "GitHub Stars Animation",
    Component: GitHubStarsAnimationDemo,
    url: "https://smoothui.dev/docs/components/github-stars-animation",
  },
  {
    title: "Glow Hover Cards",
    Component: GlowHoverCardDemo,
    url: "https://smoothui.dev/docs/components/glow-hover-card",
  },
  {
    title: "Grid Loader",
    Component: GridLoaderDemo,
    url: "https://smoothui.dev/docs/components/grid-loader",
  },
  {
    title: "Infinite Slider",
    Component: InfiniteSliderDemo,
    url: "https://smoothui.dev/docs/components/infinite-slider",
  },
  {
    title: "Interactive Image Selector",
    Component: InteractiveImageSelectorDemo,
    url: "https://smoothui.dev/docs/components/interactive-image-selector",
  },
  {
    title: "Job Listing Component",
    Component: JobListingComponentDemo,
    url: "https://smoothui.dev/docs/components/job-listing-component",
  },
  {
    title: "Number Flow",
    Component: NumberFlowDemo,
    url: "https://smoothui.dev/docs/components/number-flow",
  },
  {
    title: "Power Off Slide",
    Component: PowerOffSlideDemo,
    url: "https://smoothui.dev/docs/components/power-off-slide",
  },
  {
    title: "Price Flow",
    Component: PriceFlowDemo,
    url: "https://smoothui.dev/docs/components/price-flow",
  },
  {
    title: "Product Card",
    Component: ProductCardDemo,
    url: "https://smoothui.dev/docs/components/product-card",
  },
  {
    title: "Reviews Carousel",
    Component: ReviewsCarouselDemo,
    url: "https://smoothui.dev/docs/components/reviews-carousel",
  },
  {
    title: "Rich Popover",
    Component: RichPopoverDemo,
    url: "https://smoothui.dev/docs/components/rich-popover",
  },
  {
    title: "Select",
    Component: SelectDemo,
    url: "https://smoothui.dev/docs/primitives/select",
  },
  {
    title: "Siri Orb",
    Component: SiriOrbDemo,
    url: "https://smoothui.dev/docs/components/siri-orb",
  },
  {
    title: "Scramble Hover",
    Component: ScrambleHoverDemo,
    url: "https://smoothui.dev/docs/components/scramble-hover",
  },
  {
    title: "Switchboard Card",
    Component: SwitchboardCardDemo,
    url: "https://smoothui.dev/docs/components/switchboard-card",
    columnSpan: 2,
  },
  {
    title: "Typewriter Text",
    Component: TypewriterTextDemo,
    url: "https://smoothui.dev/docs/components/typewriter-text",
  },
];
