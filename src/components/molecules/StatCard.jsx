import { Flex, Text, Box } from '@chakra-ui/react'
import { Card } from '../atoms/Card'
import { Icon } from '../atoms/Icon'

export function StatCard({ label, value, icon, trend, trendUp = true, color = 'primary' }) {
  return (
    <Card hover>
      <Flex justify="space-between" align="start">
        <Box>
          <Text fontSize="sm" color="muted" mb={1}>
            {label}
          </Text>
          <Text fontSize="2xl" fontWeight="bold" color="fg">
            {value}
          </Text>
          {trend && (
            <Flex align="center" gap={1} mt={2}>
              <Icon name={trendUp ? 'trending_up' : 'trending_down'} size={16} color={trendUp ? 'green.500' : 'red.500'} />
              <Text fontSize="xs" color={trendUp ? 'green.600' : 'red.600'}>
                {trend}
              </Text>
            </Flex>
          )}
        </Box>
        <Flex w={12} h={12} bg={`${color === 'primary' ? 'brand' : color}.50`} borderRadius="xl" align="center" justify="center">
          <Icon name={icon} color={`var(--chakra-colors-${color === 'primary' ? 'primary' : color})`} />
        </Flex>
      </Flex>
    </Card>
  )
}
