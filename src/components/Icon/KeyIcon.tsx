import * as Icon from '@ant-design/icons';
import { isNil } from "@houkunlin/antd-utils";

export function getIconKeys() {
  return Object.keys(Icon);
}

export function getIcon(icon?: string) {
  if (isNil(icon)) {
    return undefined;
  }
  // @ts-ignore
  const CustomIcon1 = Icon[icon];
  if (!isNil(CustomIcon1)) {
    return CustomIcon1;
  }
  // @ts-ignore
  const CustomIcon2 = Icon[icon + 'Outlined'];
  if (!isNil(CustomIcon2)) {
    return CustomIcon2;
  }

  const icon2 = icon + 'outlined';

  const iconKeys = Object.keys(Icon);
  for (const key of iconKeys) {
    const lowerCase = key.toLowerCase();
    if (lowerCase === icon2 || lowerCase === icon) {
      // @ts-ignore
      return Icon[key];
    }
  }
  return undefined;
}

export default function KeyIcon(props: { icon: string; }) {
  const { icon } = props;
  if (isNil(icon)) {
    return undefined;
  }
  // @ts-ignore
  const CustomIcon = getIcon(icon);
  if (isNil(CustomIcon)) {
    return undefined;
  }
  return <CustomIcon />;
}
