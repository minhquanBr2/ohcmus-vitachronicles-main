import { TimelineSectionProps } from "@shared-components";

export type TimelineSectionWrapperProps = TimelineSectionProps &{
    open: boolean;
    onClose: () => void;
}