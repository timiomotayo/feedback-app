import PropTypes from "prop-types";

export default function Header({ text="Feedback UI" }) {
    return (
        <header>
            <div className="container">
                <h1>{text}</h1>
            </div>
        </header>
    )
}

Header.propTypes = {
    text: PropTypes.string
}