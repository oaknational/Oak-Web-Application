import styled from "styled-components";
import { OakFlex, OakFlexProps } from "@oaknational/oak-components";

export type CardProps = OakFlexProps;

const Card = styled(OakFlex).attrs<CardProps>((props) => ({
  $pa: props.$pa ?? "spacing-24",
  $flexDirection: props.$flexDirection ?? "column",
  $flexGrow: props.$flexGrow ?? 1,
  $position: props.$position ?? "relative",
}))``;

export default Card;
