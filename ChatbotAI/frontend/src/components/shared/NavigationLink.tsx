import { Link } from "react-router-dom";

type Props = {
    to: string;
    bg: string;
    text: string;
    textColor: string;
    onClick?: () => Promise<void>;
}
const NavigationLink = (props: Props) => {
  return (
    <>
        <Link className="font-medium uppercase mr-2.5 ml-2.5 py-2 px-5 rounded-lg no-underline tracking-wide" to={props.to} style={{ background: props.bg, color: props.textColor }}>{props.text}</Link>
    </>
  )
}

export default NavigationLink