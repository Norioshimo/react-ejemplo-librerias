import { useForm, type SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Esquema Yup
const schema = yup
  .object({
    nombre: yup.string().required("El nombre es obligatorio"),
    correo: yup
      .string()
      .email("Correo inválido")
      .required("El correo es obligatorio"),
    password: yup.string().min(6).required("La contraseña es obligatoria"),
    confirmarPassword: yup
      .string()
      .oneOf([yup.ref("password")], "Las contraseñas no coinciden")
      .required("Debes confirmar la contraseña"),
    fechaNacimiento: yup
      .date()
      .typeError("Fecha inválida")
      .required("Fecha de nacimiento requerida")
      .test("es-mayor-de-edad", "Debe ser mayor de edad", (value) => {
        if (!value) return false;
        const hoy = new Date();
        const edad = hoy.getFullYear() - value.getFullYear();
        return edad >= 18;
      }),
    pais: yup.string().required(),
    provincia: yup.string().when("pais", {
      is: (val: string) => val === "ar",
      then: (schema) => schema.required("Provincia es requerida"),
      otherwise: (schema) => schema.notRequired(),
    }),
    fotoDelUsuario: yup.string().notRequired(),
    terminos: yup
      .boolean()
      .oneOf([true], "Debes aceptar los términos")
      .notRequired(),
  })
  .required();

// Tipo inferido desde Yup
type FormData = yup.InferType<typeof schema>;

export const YupForm = () => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema) as any,
    shouldUnregister: true,
    defaultValues: {
      nombre: "Norio",
      correo: "",
      password: "",
      confirmarPassword: "",
      provincia: "",
      fotoDelUsuario: "",
      terminos: false,
    },
  });

  const onSubmit: SubmitHandler<Partial<FormData>> = (data) => {
    console.log("Datos validados:", data);
    reset();
  };

  const pais = watch("pais");

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h1>Formulario con Yup + TypeScript + React Hook Form</h1>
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

      <label>Fecha de Nacimiento</label>
      <input type="date" {...register("fechaNacimiento")} />
      {errors.fechaNacimiento && <span>{errors.fechaNacimiento.message}</span>}

      <label>Pais</label>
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
        onChange={(e) => {
          const files = e.target.files;
          if (files && files.length > 0) {
            setValue("fotoDelUsuario", files[0].name); // O usar files[0] si quieres guardar el File
          } else {
            setValue("fotoDelUsuario", "");
          }
        }}
      />

      <label>Aceptar términos y condiciones</label>
      <input type="checkbox" {...register("terminos")} />
      {errors.terminos && <span>{errors.terminos.message}</span>}

      <button type="submit">Enviar</button>

      <pre>{JSON.stringify(watch(), null, 2)}</pre>
    </form>
  );
};
