interface IDropdownItem {
  value: string;
  title: string;
}

export interface IDropdown {
  items: IDropdownItem[];
  selectedItem: string;
}
