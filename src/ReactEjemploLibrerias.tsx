 
import { FormikForm, ReactHookForm, YupForm, ZodForm } from "./pages";
 
export const ReactEjemploLibrerias = () => {
  return (
    <>
      <ReactHookForm />
      <hr/>
      <YupForm/>
      <hr/>
      <ZodForm/>
      <hr/>
      <FormikForm/>
      <hr/>


    </>
  );
};
