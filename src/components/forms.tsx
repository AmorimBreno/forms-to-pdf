import React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { gerarPDF } from '../utils/gerarPDF';

export type FormData = {
  paciente: string;
  cpf: string;
  data: string;
  temas: string;
  tecnicas: string;
  planoAcao: string;
  proximaSessao: string;
};

const Formulario: React.FC = () => {
  const { register, handleSubmit } = useForm<FormData>();

  const onSubmit: SubmitHandler<FormData> = (data) => {
    gerarPDF(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("paciente")} placeholder="Paciente" />
      <input {...register("cpf")} placeholder="CPF" />
      <input type="date" {...register("data")} />

      <textarea {...register("temas")} placeholder="Temas abordados" />
      <textarea {...register("tecnicas")} placeholder="Técnicas e intervenções utilizadas" />
      <textarea {...register("planoAcao")} placeholder="Plano de ação" />
      <textarea {...register("proximaSessao")} placeholder="Planejado para a sessão seguinte" />

      <button type="submit">Gerar PDF</button>
    </form>
  );
};

export default Formulario;