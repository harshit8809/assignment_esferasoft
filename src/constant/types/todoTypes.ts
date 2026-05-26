

export interface TodoType {
  userId: number
  id: number
  title: string
  completed: boolean
}

export interface CheckBoxProps {
  onPress: () => void
  isChecked: boolean
  height?: number
  width?: number
  cricular?: boolean
  tickSize?: number
}

export interface TodoCardProps {
  item: TodoType,
  onPress: () => void,
  onEditPress: () => void
}