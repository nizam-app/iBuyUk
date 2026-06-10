import { Box, Text } from '@chakra-ui/react'
import { Input } from '../atoms/Input'
import { NativeSelect } from '@chakra-ui/react'

export function FormField({ label, error, required, children, ...props }) {
  return (
    <Box {...props}>
      {label && (
        <Text fontSize="sm" fontWeight="medium" mb={1.5} color="fg">
          {label}
          {required && (
            <Text as="span" color="red.500" ml={1}>
              *
            </Text>
          )}
        </Text>
      )}
      {children}
      {error && (
        <Text fontSize="xs" color="red.500" mt={1}>
          {error}
        </Text>
      )}
    </Box>
  )
}

export function TextField({ label, required, error, ...inputProps }) {
  return (
    <FormField label={label} required={required} error={error}>
      <Input required={required} {...inputProps} />
    </FormField>
  )
}

export function SelectField({ label, required, error, options, placeholder, ...selectProps }) {
  return (
    <FormField label={label} required={required} error={error}>
      <NativeSelect.Root>
        <NativeSelect.Field bg="white" borderColor="border" borderRadius="lg" px={4} py={2.5} fontSize="sm" {...selectProps}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value || opt} value={opt.value || opt}>
              {opt.label || opt}
            </option>
          ))}
        </NativeSelect.Field>
      </NativeSelect.Root>
    </FormField>
  )
}
