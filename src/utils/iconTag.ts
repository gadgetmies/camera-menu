// CSV cells may embed icons as <i name="camera"/>. The quotes around the name are
// optional here because the CSV parser drops them when the cell itself is unquoted.
const ICON_TAG = /<i\s+name="?([^"/>]+)"?\s*\/>/

export const getIconName = (key: string): string | null => key.match(ICON_TAG)?.[1].trim() ?? null

export const stripIconTags = (key: string): string => key.replace(new RegExp(ICON_TAG, 'g'), '')
