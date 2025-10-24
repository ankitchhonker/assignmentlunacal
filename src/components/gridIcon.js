import { SvgIcon } from "@mui/material";

function Grid3x2Icon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      {/* Column 1 */}
      <rect x="4" y="3" width="6" height="5" rx="1" />
      <rect x="4" y="10" width="6" height="5" rx="1" />
      <rect x="4" y="17" width="6" height="5" rx="1" />

      {/* Column 2 */}
      <rect x="13" y="3" width="6" height="5" rx="1" />
      <rect x="13" y="10" width="6" height="5" rx="1" />
      <rect x="13" y="17" width="6" height="5" rx="1" />
    </SvgIcon>
  );
}

export default Grid3x2Icon;
