// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import ContactForm from './ContactForm'

vi.mock('./contact/CalEmbed', () => ({
  CalEmbed: ({ leadId }: { leadId: string }) => <div>Calendario: {leadId}</div>,
}))

describe('ContactForm', () => {
  beforeEach(() => {
    window.sessionStorage.clear()
  })

  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
  })

  it.each(['phone', 'email'])(
    'solo pide un canal y omite el otro al enviar por %s',
    async (channel) => {
      const mock = vi.fn().mockResolvedValue({ ok: false, status: 502 })
      vi.stubGlobal('fetch', mock)
      render(<ContactForm />)
      fireEvent.change(screen.getByLabelText('Tu nombre'), { target: { value: 'Ana' } })
      fireEvent.change(screen.getByLabelText('Teléfono'), { target: { value: '600000000' } })
      if (channel === 'email') {
        fireEvent.click(screen.getByRole('radio', { name: 'Email' }))
        expect(screen.queryByLabelText('Teléfono')).toBeNull()
        fireEvent.change(screen.getByRole('textbox', { name: 'Email' }), {
          target: { value: 'ana@example.test' },
        })
      }
      fireEvent.click(screen.getByRole('button'))
      await screen.findByRole('alert')
      expect(JSON.parse(mock.mock.calls[0][1].body)).toMatchObject({
        phone: channel === 'phone' ? '600000000' : '',
        email: channel === 'email' ? 'ana@example.test' : '',
      })
    },
  )

  it('muestra los cuatro campos y valida todos antes de enviar', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    render(<ContactForm stayOnPage />)

    expect(screen.getByLabelText('Nombre completo')).toBeTruthy()
    expect(screen.getByLabelText('Email')).toBeTruthy()
    expect(screen.getByLabelText('Teléfono')).toBeTruthy()
    expect(screen.getByLabelText(/Empresa o sector/)).toBeTruthy()
    expect(screen.queryByText(/idioma/i)).toBeNull()
    expect(screen.queryByText('Siguiente')).toBeNull()

    await user.click(screen.getByRole('button', { name: 'Continuar para elegir hora' }))

    expect(screen.getByText('El nombre es obligatorio')).toBeTruthy()
    expect(screen.getByText('El email es obligatorio')).toBeTruthy()
    expect(screen.getByText('El teléfono es obligatorio')).toBeTruthy()
    await waitFor(() =>
      expect(document.activeElement).toBe(screen.getByLabelText('Nombre completo')),
    )
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('envía al pulsar Enter y abre el calendario sin pedir empresa ni idioma', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ leadId: 'lead-1' }),
    })
    vi.stubGlobal('fetch', fetchMock)
    render(<ContactForm stayOnPage />)

    await user.type(screen.getByLabelText('Nombre completo'), 'Ana García')
    await user.type(screen.getByLabelText('Email'), 'ana@example.test')
    await user.type(screen.getByLabelText('Teléfono'), '666 123 456{Enter}')

    expect(await screen.findByText('Calendario: lead-1')).toBeTruthy()
    const body = JSON.parse(fetchMock.mock.calls[0][1].body)
    expect(body).toMatchObject({ name: 'Ana García', email: 'ana@example.test', company: '' })
    expect(body).not.toHaveProperty('language')
  })

  it('mantiene los datos tras un error y no envía dos veces mientras espera', async () => {
    const user = userEvent.setup()
    const response = Promise.withResolvers<Response>()
    const fetchMock = vi
      .fn()
      .mockReturnValueOnce(response.promise)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ leadId: 'lead-retry' }),
      })
    vi.stubGlobal('fetch', fetchMock)
    render(<ContactForm stayOnPage />)

    await user.type(screen.getByLabelText('Nombre completo'), 'Ana García')
    await user.type(screen.getByLabelText('Email'), 'ana@example.test')
    await user.type(screen.getByLabelText('Teléfono'), '600 000 000')
    await user.click(screen.getByRole('button', { name: 'Continuar para elegir hora' }))

    const pending = screen.getByRole<HTMLButtonElement>('button', {
      name: 'Continuar para elegir hora…',
    })
    expect(pending.disabled).toBe(true)
    const form = pending.form
    expect(form).not.toBeNull()
    if (form) fireEvent.submit(form)
    expect(fetchMock).toHaveBeenCalledTimes(1)

    response.resolve(new Response(null, { status: 502 }))
    expect((await screen.findByRole('alert')).textContent).toContain('Inténtalo de nuevo')
    expect(screen.getByLabelText<HTMLInputElement>('Email').value).toBe('ana@example.test')

    await user.click(screen.getByRole('button', { name: 'Continuar para elegir hora' }))
    expect(await screen.findByText('Calendario: lead-retry')).toBeTruthy()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })
})
