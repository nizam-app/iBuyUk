import { Table, Box } from '@chakra-ui/react'

export function DataTable({ columns, children, ...props }) {
  return (
    <Box overflowX="auto" borderRadius="xl" border="1px solid" borderColor="border" bg="white">
      <Table.Root size="sm" {...props}>
        <Table.Header bg="surface.low">
          <Table.Row>
            {columns.map((col) => (
              <Table.ColumnHeader key={col.key} px={4} py={3} fontSize="xs" fontWeight="semibold" color="muted" textTransform="uppercase">
                {col.label}
              </Table.ColumnHeader>
            ))}
          </Table.Row>
        </Table.Header>
        <Table.Body>{children}</Table.Body>
      </Table.Root>
    </Box>
  )
}

export function DataTableRow({ children }) {
  return (
    <Table.Row _hover={{ bg: 'surface.low' }} borderBottom="1px solid" borderColor="border">
      {children}
    </Table.Row>
  )
}

export function DataTableCell({ children, ...props }) {
  return (
    <Table.Cell px={4} py={3} fontSize="sm" {...props}>
      {children}
    </Table.Cell>
  )
}
