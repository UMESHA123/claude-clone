import z from "zod";

export const PlannerSchema = z.object({
    name: z.string(),
    description: z.string(),
    techstach: z.string(),
    feature: z.string(),
    plan: z.string()
})

export const ImplementationTask = z.object({
    taskDescription: z.string()
})

export const TaskPlan = z.object({
    implementationSteps: z.array(ImplementationTask),
})

export const CoderSchema = z.object({
    taskPlan: z.object(TaskPlan),
})