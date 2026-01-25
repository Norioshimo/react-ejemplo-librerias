import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label"; 
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";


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
    <>
      <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
        <Card className="w-full max-w-lg p-6">
          <CardHeader>
            <CardTitle>
              <h1>Formulario con Formik + Zod</h1>{" "}
            </CardTitle>
          </CardHeader>

          <CardContent>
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
                <Form className="flex flex-col gap-4">
                  <div className="flex-1 flex flex-col">
                    <Label htmlFor="nombre">Nombre</Label>
                    <Field name="nombre" placeholder="Nombre" id="nombre" />
                    <ErrorMessage
                      name="nombre"
                      component="span"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div className="flex-1 flex flex-col">
                    <Label htmlFor="correo">Correo</Label>
                    <Field
                      name="correo"
                      type="email"
                      placeholder="Correo"
                      id="correo"
                    />
                    <ErrorMessage
                      name="correo"
                      component="span"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div className="flex-1 flex flex-col">
                    <Label htmlFor="password">Password</Label>
                    <Field
                      name="password"
                      type="password"
                      placeholder="Password"
                      id="password"
                    />
                    <ErrorMessage
                      name="password"
                      component="span"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div className="flex-1 flex flex-col">
                    <Label htmlFor="confirm-password">Confirmar Password</Label>
                    <Field
                      name="confirmarPassword"
                      type="password"
                      placeholder="Confirmar Password"
                      id="confirm-password"
                    />
                    <ErrorMessage
                      name="confirmarPassword"
                      component="span"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div className="flex-1 flex flex-col">
                    <Label htmlFor="fecha-nacimiento">
                      Fecha de nacimiento
                    </Label>
                    <Field
                      name="fechaNacimiento"
                      type="date"
                      id="fecha-nacimiento"
                    />
                    <ErrorMessage
                      name="fechaNacimiento"
                      component="span"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div className="flex-1 flex flex-col">
                    <Label htmlFor="pais">País</Label>

                    <Select
                      value={values.pais} // formik value
                      onValueChange={(val) => setFieldValue("pais", val)} // actualiza Formik
                      
                    >
                      <SelectTrigger id="pais" className="w-full">
                        <SelectValue placeholder="Selecciona un país" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mx">México</SelectItem>
                        <SelectItem value="co">Colombia</SelectItem>
                        <SelectItem value="ar">Argentina</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex-1 flex flex-col">
                    {values.pais === "ar" && (
                      <>
                        <Label htmlFor="provincia">Provincia</Label>
                        <Input 
                          name="provincia"
                          placeholder="Provincia"
                          id="provincia"
                        />
                        <ErrorMessage
                          name="provincia"
                          component="span"
                          className="text-red-500 text-sm mt-1"
                        />
                      </>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col">
                    <Label htmlFor="foto-perfil">Foto de perfil</Label>
                    <input
                      id="foto-perfil"
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        setFieldValue("fotoDelUsuario", file);
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = () =>
                            setPreview(reader.result as string);
                          reader.readAsDataURL(file);
                        } else {
                          setPreview(null);
                        }
                      }}
                    />
                  </div>

                  <div className="flex-1 flex flex-col">
                    {preview && (
                      <img
                        src={preview}
                        alt="preview"
                        style={{ width: 150, marginTop: 10 }}
                      />
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="terminos"
                      checked={values.terminos}
                      onCheckedChange={(checked) =>
                        setFieldValue("terminos", !!checked)
                      }
                      className="w-5 h-5 border border-gray-400 rounded checked:bg-blue-500"
                    />
                    <Label htmlFor="terminos" className="select-none">
                      Aceptar términos y condiciones
                    </Label>

                    <ErrorMessage
                      name="terminos"
                      component="span"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <Button
                    type="submit"
                    style={{ display: "block", marginTop: 20 }}
                  >
                    Enviar
                  </Button>

                  <hr />
                  <pre>{JSON.stringify(values, null, 2)}</pre>
                </Form>
              )}
            </Formik>
          </CardContent>
        </Card>
      </div>
    </>
  );
};
