import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import WaveformPlayer from './WaveformPlayer'

describe('WaveformPlayer', () => {
  it('displays elapsed time, duration, and waveform bars', () => {
    const { container } = render(
      <WaveformPlayer
        peaks={[20, 60, 100, 40]}
        currentTime={65}
        duration={163}
        isPlaying={false}
        onTogglePlay={() => {}}
      />
    )

    expect(screen.getByText('1:05')).toBeInTheDocument()
    expect(screen.getByText('2:43')).toBeInTheDocument()
    expect(container.querySelectorAll('.wf-bar')).toHaveLength(4)
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuenow', '65')
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuemax', '163')
  })

  it('wires play/pause, +/-10s skip, and previous/next controls', async () => {
    const user = userEvent.setup()
    const onTogglePlay = vi.fn()
    const onSkipBack = vi.fn()
    const onSkipForward = vi.fn()
    const onPrev = vi.fn()
    const onNext = vi.fn()

    render(
      <WaveformPlayer
        currentTime={30}
        duration={120}
        isPlaying={true}
        onTogglePlay={onTogglePlay}
        onSkipBack={onSkipBack}
        onSkipForward={onSkipForward}
        onPrev={onPrev}
        onNext={onNext}
        hasPrev={true}
        hasNext={true}
        prevLabel="Previous chapter"
        nextLabel="Next chapter"
      />
    )

    await user.click(screen.getByRole('button', { name: 'Previous chapter' }))
    await user.click(screen.getByRole('button', { name: 'Back 10 seconds' }))
    await user.click(screen.getByRole('button', { name: 'Pause' }))
    await user.click(screen.getByRole('button', { name: 'Forward 10 seconds' }))
    await user.click(screen.getByRole('button', { name: 'Next chapter' }))

    expect(onPrev).toHaveBeenCalledTimes(1)
    expect(onSkipBack).toHaveBeenCalledTimes(1)
    expect(onTogglePlay).toHaveBeenCalledTimes(1)
    expect(onSkipForward).toHaveBeenCalledTimes(1)
    expect(onNext).toHaveBeenCalledTimes(1)
  })

  it('seeks when clicking on the waveform or pressing arrow keys', () => {
    const onSeek = vi.fn()
    render(
      <WaveformPlayer
        currentTime={30}
        duration={100}
        onTogglePlay={() => {}}
        onSeek={onSeek}
      />
    )

    const slider = screen.getByRole('slider')
    vi.spyOn(slider, 'getBoundingClientRect').mockReturnValue({
      left: 0,
      width: 200,
      top: 0,
      bottom: 50,
      right: 200,
      height: 50,
    })

    fireEvent.click(slider, { clientX: 100 })
    expect(onSeek).toHaveBeenCalledWith(50)

    fireEvent.keyDown(slider, { key: 'ArrowRight' })
    expect(onSeek).toHaveBeenCalledWith(40)

    fireEvent.keyDown(slider, { key: 'ArrowLeft' })
    expect(onSeek).toHaveBeenCalledWith(20)
  })
})
