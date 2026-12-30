import { useState } from 'react'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'

const validationSchema = Yup.object().shape({
  username: Yup.string()
    .required('Username is required')
    .min(3, 'Username must be at least 3 characters'),
  password: Yup.string()
    .required('Password is required')
    .min(6, 'Password must be at least 6 characters'),
})

function Login() {
  const [submittedData, setSubmittedData] = useState(null)

  const handleSubmit = (values, { setSubmitting }) => {
    setSubmittedData({ username: values.username, password: values.password })
    alert(`Login submitted!\nUsername: ${values.username}\nPassword: ${values.password}`)
    setSubmitting(false)
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h2 className="card-title text-center mb-4">Login</h2>

              <Formik
                initialValues={{ username: '', password: '' }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ errors, touched, isSubmitting }) => (
                  <Form noValidate>
                    <div className="mb-3">
                      <label htmlFor="username" className="form-label">
                        Username
                      </label>
                      <Field
                        name="username"
                        type="text"
                        className={`form-control ${touched.username && errors.username ? 'is-invalid' : ''}`}
                        id="username"
                        placeholder="Enter your username"
                        autoComplete="username"
                      />
                      <ErrorMessage
                        name="username"
                        component="div"
                        className="invalid-feedback"
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="password" className="form-label">
                        Password
                      </label>
                      <Field
                        name="password"
                        type="password"
                        className={`form-control ${touched.password && errors.password ? 'is-invalid' : ''}`}
                        id="password"
                        placeholder="Enter your password"
                        autoComplete="current-password"
                      />
                      <ErrorMessage
                        name="password"
                        component="div"
                        className="invalid-feedback"
                      />
                    </div>

                    {(touched.username && errors.username) || (touched.password && errors.password) ? (
                      <div className="alert alert-danger mb-3" role="alert">
                        <strong>Validation Errors:</strong>
                        <ul className="mb-0 mt-2">
                          {touched.username && errors.username && (
                            <li>{errors.username}</li>
                          )}
                          {touched.password && errors.password && (
                            <li>{errors.password}</li>
                          )}
                        </ul>
                      </div>
                    ) : null}

                    <button
                      type="submit"
                      className="btn btn-primary w-100"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Logging in...' : 'Login'}
                    </button>
                  </Form>
                )}
              </Formik>

              {submittedData && (
                <div className="alert alert-success mt-3" role="alert">
                  <strong>Submitted Data:</strong>
                  <pre className="mb-0 mt-2 small">
                    {JSON.stringify(submittedData, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login