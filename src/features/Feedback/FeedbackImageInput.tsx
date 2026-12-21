import {useRef, useState} from 'react'
import {Button, FileInput} from '@/component'
import {compressFeedbackImage, validateFeedbackImageInput} from './feedbackImage.ts'
import {MdCancel} from "react-icons/md"

type Props = {
  image: File | null,
  onChange: (image: File | null) => void,
  onProcessingChange?: (processing: boolean) => void,
  onInvalidChange?: (invalid: boolean) => void,
  disabled?: boolean,
}

export default function FeedbackImageInput({
                                             image,
                                             onChange,
                                             onProcessingChange,
                                             onInvalidChange,
                                             disabled = false
                                           }: Props) {
  const [source, setSource] = useState<File | null>(null)
  const [inputGeneration, setInputGeneration] = useState(0)
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')
  const generation = useRef(0)

  const processFile = async (file: File) => {
    const current = ++generation.current
    setProcessing(true)
    onProcessingChange?.(true)
    onInvalidChange?.(false)
    setError('')
    try {
      const result = await compressFeedbackImage(validateFeedbackImageInput(file))
      if (generation.current === current) {
        onChange(result)
        onInvalidChange?.(false)
      }
    } catch (cause) {
      if (generation.current === current) {
        onChange(null)
        onInvalidChange?.(true)
        setError(cause instanceof Error && /[\u4e00-\u9fff]/.test(cause.message) ? cause.message : '圖片處理失敗，請重試或移除圖片。')
      }
    } finally {
      if (generation.current === current) setProcessing(false)
      if (generation.current === current) onProcessingChange?.(false)
    }
  }

  const selectFile = (file?: File) => {
    if (!file) return
    setSource(file)
    void processFile(file)
  }

  const removeFile = () => {
    generation.current += 1
    setSource(null)
    setError('')
    setProcessing(false)
    onProcessingChange?.(false)
    onInvalidChange?.(false)
    onChange(null)
    setInputGeneration(value => value + 1)
  }

  return (
    <div className='mt-4'>
      <label htmlFor='feedback-attachment' className='label block mb-1'>圖片附件</label>
      <div className='join w-full'>
        <FileInput
          key={inputGeneration}
          id='feedback-attachment'
          accept='image/jpeg,image/png,image/webp'
          size='sm'
          className='join-item w-full'
          disabled={disabled || processing}
          onChange={event => selectFile(event.currentTarget.files?.[0])}
        />
        {source && (
          <Button
            type='button'
            size='sm'
            style='outline'
            color='secondary'
            className='join-item'
            disabled={disabled || processing}
            onClick={removeFile}
          >
            <MdCancel className='size-4'/>
          </Button>
        )}
        {source && !image && !processing && error && (
          <Button type='button'
                  size='sm'
                  style='soft'
                  color='warning'
                  onClick={() => void processFile(source)}>重試圖片處理</Button>
        )}
      </div>
      {processing && <div role='status'>圖片處理中</div>}
      {error && <div className='text-sm text-error' role='status'>{error}</div>}

    </div>
  )
}