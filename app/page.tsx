import { ControlledInputField } from '@/components/form/ControlledInputField';
import { ConfirmDeleteDialog } from '@/components/modal/ConfirmDialogDelete';

import { Button } from '@/components/ui/button';
export default function Home() {
  return (
    <>
      <main>
        <section>
          <h1 className="text-amber-800">This is edusipnos offcial</h1>
          <Button className="bg-secondary hover:bg-third">press here</Button>
          {/* <ControlledInputField
            control={form.control}
            name="age"
            label="Age"
            type="number"
            transform={(value) => Number(value)}
          /> */}

          {/* <ConfirmDeleteDialog
            title="Delete task?"
            description={`This will permanently delete "${task.title}".`}
            onConfirm={() => handleDelete(task.id)}
          /> */}
        </section>
      </main>
    </>
  );
}
