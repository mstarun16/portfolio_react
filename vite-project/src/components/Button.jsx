function Button({
  children,
  href,
  variant = 'primary',
  type = 'button',
  target,
  rel,
  onClick,
}) {
  const className = `button ${variant}`

  if (href) {
    return (
      <a className={className} href={href} target={target} rel={rel} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button className={className} type={type} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button
