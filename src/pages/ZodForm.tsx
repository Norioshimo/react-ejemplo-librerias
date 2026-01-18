import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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

// Tipo inferido
type FormData = z.infer<typeof schema>;

export const ZodForm = () => {
  const [preview, setPreview] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      nombre: "Norio",
      correo: "",
      password: "",
      confirmarPassword: "",
      fechaNacimiento: "",
      pais: "mx",
      provincia: "",
      fotoDelUsuario: undefined,
      terminos: false,
    },
  });

  const pais = watch("pais");

  const onSubmit = (data: FormData) => {
    console.log("Datos validados:", data);
    alert("Enviando datos");
    reset();
    setPreview(null);
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h1>Formulario con React Hook Form + Zod</h1>
        <hr />

        <label>Nombre</label>
        <input type="text" {...register("nombre")} />
        {errors.nombre && <span>{errors.nombre.message}</span>}

        <label>Correo</label>
        <input type="email" {...register("correo")} />
        {errors.correo && <span>{errors.correo.message}</span>}

        <label>Password</label>
        <input type="password" {...register("password")} />
        {errors.password && <span>{errors.password.message}</span>}

        <label>Confirmar Password</label>
        <input type="password" {...register("confirmarPassword")} />
        {errors.confirmarPassword && (
          <span>{errors.confirmarPassword.message}</span>
        )}

        <label>Fecha de nacimiento</label>
        <input type="date" {...register("fechaNacimiento")} />
        {errors.fechaNacimiento && (
          <span>{errors.fechaNacimiento.message}</span>
        )}

        <label>País</label>
        <select {...register("pais")}>
          <option value="mx">México</option>
          <option value="co">Colombia</option>
          <option value="ar">Argentina</option>
        </select>

        {/* Provincia solo si pais === "ar" */}
        {pais === "ar" && (
          <>
            <label>Provincia</label>
            <input type="text" {...register("provincia")} />
            {errors.provincia && <span>{errors.provincia.message}</span>}
          </>
        )}

        <label>Foto de perfil</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            setValue("fotoDelUsuario", file);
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
          <input type="checkbox" {...register("terminos")} /> Aceptar términos y
          condiciones
        </label>
        {errors.terminos && <span>{errors.terminos.message}</span>}

        <button type="submit" style={{ display: "block", marginTop: 20 }}>
          Enviar
        </button>

        <hr />
        <pre>{JSON.stringify(watch(), null, 2)}</pre>
      </form>
    </>
  );
};
