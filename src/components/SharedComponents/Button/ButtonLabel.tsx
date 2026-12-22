import styled from "styled-components";
import { OakSpan } from "@oaknational/oak-components";

import ellipsis from "@/styles/ellipsis";
import typography, { TypographyProps } from "@/styles/utils/typography";

const ButtonLabel = styled(OakSpan).attrs<TypographyProps>((props) => ({
  $font: props.$font ?? "heading-7",
}))<TypographyProps>`
  display: inline-block;
  vertical-align: text-top;
  max-width: 100%;
  ${typography}
  ${ellipsis}
`;

export default ButtonLabel;
