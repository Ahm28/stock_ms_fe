import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
  
  export function CardComp({
      label,
      description,
      children,
      addtionalHeader,
      ...props
  }: React.ComponentProps<typeof Card> & {
      label?: string
      description?: string,
      addtionalHeader?: React.ReactNode,
      children?: React.ReactNode
  }) {
    return (
      <Card className="w-full" {...props}>
        <CardHeader>
            <div className="flex justify-between">
                {
                    label && (
                      <CardTitle className='text-lg text-dark'>{label}</CardTitle>
                    )
                }
                {
                    addtionalHeader
                }
            </div>
          {
            description && (
              <CardDescription>{description}</CardDescription>
            )
          }
        </CardHeader>
        <CardContent>
          {children}
        </CardContent>
      </Card>
    )
  }