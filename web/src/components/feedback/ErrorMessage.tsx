import React from 'react'

interface ErrorMessageProps {
  message: string
}

const ErrorMessage = (props: ErrorMessageProps) => {
    const { message } = props;
  return (
    <p style={{ color: "red" }}>Error: {message}</p>
  )
}

export default ErrorMessage