import { Box } from '@chakra-ui/react'
import { TimelineItem } from '../molecules/TimelineItem'
import { timelineSteps } from '../../data/mockData'

export function OrderTimeline({ completedSteps = [] }) {
  const activeIndex = completedSteps.length

  return (
    <Box>
      {timelineSteps.map((step, i) => (
        <TimelineItem
          key={step.key}
          label={step.label}
          icon={step.icon}
          complete={completedSteps.includes(step.key)}
          active={i === activeIndex && !completedSteps.includes(step.key)}
          isLast={i === timelineSteps.length - 1}
        />
      ))}
    </Box>
  )
}
