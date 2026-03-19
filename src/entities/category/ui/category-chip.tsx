import { FilterChip } from "@/shared/ui/filter-chip";

type CategoryChipProps = {
  label: string;
  active?: boolean;
  onClick?: () => void;
};

export const CategoryChip = ({ label, active, onClick }: CategoryChipProps) => (
  <FilterChip label={label} active={active} onClick={onClick} />
);