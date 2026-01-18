import { set, useForm } from "react-hook-form";

interface FormData {
  nombre: string;
  correo: RegExp;
  password: string;
  confirmarPassword: string;
  fechaNacimiento: string;
  pais: string;
  provincia?: string;
  fotoDelUsuario?: string;
  terminos: boolean;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const ReactHookForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<FormData>({
    defaultValues: {
      nombre: "norio",
    },
  });

  console.log(errors);

  const onSubmit = handleSubmit((data: FormData) => {
    console.log(`Enviando formulario`);
    console.log(data);

    alert("Enviando datos");

    reset();
  });

  return (
    <>
      <form onSubmit={onSubmit}>
        <h1>Formulario con React-Hook-Form</h1>
        <hr />
        <label htmlFor="nombre">Nombre</label>
        <input
          type="text"
          {...register("nombre", {
            required: {
              value: true,
              message: "Nombre es requerido",
            },
            minLength: {
              value: 2,
              message: "Nombre debe tener menos de 2 caracteres",
            },
            maxLength: {
              value: 10,
              message: "Nombre debe tener menos de 10 caracteres",
            },
          })}
        />
        {errors.nombre && <span>{errors.nombre.message}</span>}

        <label htmlFor="correo">Correo</label>
        <input
          type="email"
          {...register("correo", {
            required: {
              value: true,
              message: "Correo es requerido",
            },
            pattern: {
              value: EMAIL_REGEX,
              message: "Correo no válido",
            },
          })}
        />

        {errors.correo && <span>{errors.correo.message}</span>}

        <label htmlFor="password">Password</label>
        <input
          type="password"
          {...register("password", {
            required: {
              value: true,
              message: "Password es requerido",
            },
            minLength: {
              value: 6,
              message: "Minimo de 6 caractreres",
            },
          })}
        />
        {errors.password && <span>{errors.password.message}</span>}

        <label htmlFor="confirmarPassword">Confirmar Passoword</label>
        <input
          type="password"
          {...register("confirmarPassword", {
            required: {
              value: true,
              message: "Password es requerido",
            },
            validate: (value) => {
              if (value === watch("password")) {
                return true;
              } else {
                return "Los passwords no coinciden";
              }
            },
          })}
        />

        {errors.confirmarPassword && (
          <span>{errors.confirmarPassword.message}</span>
        )}

        <label htmlFor="fechaNacimiento">Fecha de Nacimiento</label>
        <input
          type="date"
          {...register("fechaNacimiento", {
            required: {
              value: true,
              message: "Fecha nacimiento requerido.",
            },
            validate: (value) => {
              const fechaNacimiento = new Date(value);
              const fechaActual = new Date();

              const edad =
                fechaActual.getFullYear() - fechaNacimiento.getFullYear();
              console.log(edad);
              if (edad >= 18) {
                return true;
              } else {
                return "Debe ser mayor de edad";
              }
            },
          })}
        />
        {errors.fechaNacimiento && (
          <span>{errors.fechaNacimiento.message}</span>
        )}

        <label htmlFor="pais">Pais</label>
        <select {...register("pais")}>
          <option value="MX">México</option>
          <option value="CO">Colombia</option>
          <option value="AR">Argentina</option>
          <option value="PY">Paraguay</option>
        </select>

        {watch("pais") === "AR" && (
          <>
            <input
              type="text"
              placeholder="Provincia"
              {...register("provincia", {
                required: {
                  value: true,
                  message: "Provincia es requerida",
                },
              })}
            />
            {errors.provincia && <span>{errors.provincia.message}</span>}
          </>
        )}

        <label htmlFor="foto">Foto de perfil</label>
        <input
          type="file"
          onChange={(e) => {
            const files = e.target.files;
            if (files && files.length > 0) {
              setValue("fotoDelUsuario", files[0].name);
            }else{
              setValue("fotoDelUsuario", "");
            }
          }}
        />

        <label htmlFor="terminos">Aceptar términos y condiciones</label>
        <input
          type="checkbox"
          {...register("terminos", {
            required: true,
          })}
        />

        {errors.terminos && <span>Terminos es requerido</span>}

        <button type="submit">Enviar</button>

        <pre>{JSON.stringify(watch(), null, 2)}</pre>
      </form>
    </>
  );
};
