import { DynamicForm } from "@/components/DynamicForm";

interface Props {
  params: Promise<{ formId: string }>;
}

export default async function FormPage({ params }: Props) {
  const { formId } = await params;
  return <DynamicForm formId={formId} />;
}

export async function generateMetadata({ params }: Props) {
  const { formId } = await params;
  return {
    title: `Forma | Tourland`,
    description: `Tourland ariza formasi – ${formId}`,
  };
}
