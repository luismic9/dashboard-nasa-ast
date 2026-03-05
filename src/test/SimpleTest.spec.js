import { test, expect } from 'vitest'
import { mount } from '@vue/test-utils'

test('componente simple', () => {
  const wrapper = mount({
    template: '<div>Hola soy una prueba</div>'
  })
  expect(wrapper.text()).toBe('Hola')
})