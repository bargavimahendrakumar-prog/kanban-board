export type Status = "todo" | "inprogress" | "done";

export type Task = {
  id: string;
  title: string;
  status: Status;
};