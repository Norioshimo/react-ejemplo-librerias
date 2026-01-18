import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { z } from "zod";

// -------------------
// Esquema Zod
// -------------------
const schema = z
  .object({
    nombre: z.string().min(1, "El nombre es obligatorio"),
    correo: z.string().email("Correo inválido"),
    password: z
      .string()
      .min(6, "La contraseña debe tener al menos 6 caracteres"),
    confirmarPassword: z.string(),
    fechaNacimiento: z.string().refine((val) => {
      if (!val) return false;
      const fecha = new Date(val);
      const hoy = new Date();
      const edad = hoy.getFullYear() - fecha.getFullYear();
      return edad >= 18;
    }, "Debes ser mayor de edad"),
    pais: z.enum(["mx", "co", "ar"]),
    provincia: z.string().optional(),
    fotoDelUsuario: z.instanceof(File).optional(),
    terminos: z
      .boolean()
      .refine((val) => val === true, "Debes aceptar los términos"),
  })
  .refine((data) => data.password === data.confirmarPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmarPassword"],
  });

type FormData = z.infer<typeof schema>;

export const FormikForm = () => {
  const [preview, setPreview] = useState<string | null>(null);

  const initialValues: Partial<FormData> = {
    nombre: "Norio",
    correo: "",
    password: "",
    confirmarPassword: "",
    fechaNacimiento: "",
    pais: "mx",
    provincia: "",
    fotoDelUsuario: undefined,
    terminos: false,
  };

  const validate = (values: Partial<FormData>) => {
    const result = schema.safeParse(values);
    const errors: Record<string, string> = {};

    if (!result.success) {
      result.error.issues.forEach((issue) => {
        // Tomamos la primera parte del path y aseguramos que sea string
        const path = issue.path[0];
        if (typeof path === "string") {
          errors[path] = issue.message;
        }
      });
    }

    return errors;
  };
  return (
    <Formik
      initialValues={initialValues}
      validate={validate}
      onSubmit={(values, { resetForm }) => {
        console.log("Datos validados:", values);
        alert("Enviando datos");
        resetForm();
        setPreview(null);
      }}
    >
      {({ setFieldValue, values }) => (
        <Form>
          <h1>Formulario con Formik + Zod</h1>
          <hr />

          <label>Nombre</label>
          <Field name="nombre" placeholder="Nombre" />
          <ErrorMessage name="nombre" component="span" />

          <label>Correo</label>
          <Field name="correo" type="email" placeholder="Correo" />
          <ErrorMessage name="correo" component="span" />

          <label>Password</label>
          <Field name="password" type="password" placeholder="Password" />
          <ErrorMessage name="password" component="span" />

          <label>Confirmar Password</label>
          <Field
            name="confirmarPassword"
            type="password"
            placeholder="Confirmar Password"
          />
          <ErrorMessage name="confirmarPassword" component="span" />

          <label>Fecha de nacimiento</label>
          <Field name="fechaNacimiento" type="date" />
          <ErrorMessage name="fechaNacimiento" component="span" />

          <label>País</label>
          <Field as="select" name="pais">
            <option value="mx">México</option>
            <option value="co">Colombia</option>
            <option value="ar">Argentina</option>
          </Field>

          {values.pais === "ar" && (
            <>
              <label>Provincia</label>
              <Field name="provincia" placeholder="Provincia" />
              <ErrorMessage name="provincia" component="span" />
            </>
          )}

          <label>Foto de perfil</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              setFieldValue("fotoDelUsuario", file);
              if (file) {
                const reader = new FileReader();
                reader.onload = () => setPreview(reader.result as string);
                reader.readAsDataURL(file);
              } else {
                setPreview(null);
              }
            }}
          />
          {preview && (
            <img
              src={preview}
              alt="preview"
              style={{ width: 150, marginTop: 10 }}
            />
          )}

          <label>
            <Field type="checkbox" name="terminos" /> Aceptar términos y
            condiciones
          </label>
          <ErrorMessage name="terminos" component="span" />

          <button type="submit" style={{ display: "block", marginTop: 20 }}>
            Enviar
          </button>

          <hr />
          <pre>{JSON.stringify(values, null, 2)}</pre>
        </Form>
      )}
    </Formik>
  );
};
