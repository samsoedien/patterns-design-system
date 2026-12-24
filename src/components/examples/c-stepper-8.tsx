"use client"

import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperNav,
  StepperPanel,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/components/reui/stepper"
import { CheckIcon, LoaderCircleIcon } from "lucide-react"

const steps = [
  { title: "Account", description: "Create your account" },
  { title: "Profile", description: "Set up your profile" },
  { title: "Complete", description: "Review and finish" },
]

export function Pattern() {
  return (
    <Stepper
      defaultValue={2}
      indicators={{
        completed: (
          <CheckIcon className="cuoio:size-3.5" />
        ),
        loading: (
          <LoaderCircleIcon className="cuoio:size-3.5 cuoio:animate-spin" />
        ),
      }}
      className="cuoio:w-full cuoio:max-w-md cuoio:space-y-8"
    >
      <StepperNav>
        {steps.map((step, index) => (
          <StepperItem
            key={index}
            step={index + 1}
            className="cuoio:relative cuoio:flex-1 cuoio:items-start"
          >
            <StepperTrigger className="cuoio:flex cuoio:flex-col cuoio:gap-2.5">
              <StepperIndicator>{index + 1}</StepperIndicator>
              <StepperTitle>{step.title}</StepperTitle>
              <StepperDescription>{step.description}</StepperDescription>
            </StepperTrigger>

            {steps.length > index + 1 && (
              <StepperSeparator className="cuoio:group-data-[state=completed]/step:bg-primary cuoio:absolute cuoio:inset-x-0 cuoio:top-2.5 cuoio:start-[calc(50%+0.875rem)] cuoio:m-0 cuoio:group-data-[orientation=horizontal]/stepper-nav:w-[calc(100%-2rem+0.225rem)] cuoio:group-data-[orientation=horizontal]/stepper-nav:flex-none" />
            )}
          </StepperItem>
        ))}
      </StepperNav>

      <StepperPanel className="cuoio:text-sm">
        {steps.map((step, index) => (
          <StepperContent
            key={index}
            value={index + 1}
            className="cuoio:flex cuoio:items-center cuoio:justify-center"
          >
            {step.title} content
          </StepperContent>
        ))}
      </StepperPanel>
    </Stepper>
  )
}