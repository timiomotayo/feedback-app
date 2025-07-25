import PropTypes from 'prop-types'

function Button({ children, type, version, isDisabled}) {
  return (
    <button className={`btn btn-${version}`} type={type} disabled={isDisabled}>{children}</button>
  )
}

Button.defaultProps = {
    version: 'primary',
    isDisabled: false,
    type: 'button'
}

Button.propTypes = {
    children: PropTypes.node.isRequired,
    type: PropTypes.string,
    version: PropTypes.string,
    isDisabled: PropTypes.bool
}

export default Button

