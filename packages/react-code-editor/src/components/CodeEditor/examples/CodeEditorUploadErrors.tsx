import { useState } from 'react';
import { CodeEditor, Language } from '@patternfly/react-code-editor';
import { DropzoneErrorCode, HelperText, HelperTextItem } from '@patternfly/react-core';

export const CodeEditorUploadErrors: React.FunctionComponent = () => {
  const [code, setCode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  return (
    <>
      <CodeEditor
        isUploadEnabled
        isLanguageLabelVisible
        language={Language.json}
        code={code}
        onCodeChange={setCode}
        height="400px"
        dropzoneProps={{
          accept: { 'application/json': ['.json'] },
          maxSize: 1024,
          onDropAccepted: () => setErrorMessage(''),
          onDropRejected: (rejections) => {
            switch (rejections[0].errors[0].code) {
              case DropzoneErrorCode.FileTooLarge:
                setErrorMessage('File is larger than 1 KB');
                break;
              case DropzoneErrorCode.FileInvalidType:
                setErrorMessage('File is not a JSON file');
                break;
              case DropzoneErrorCode.TooManyFiles:
                setErrorMessage('Only one file can be uploaded at a time');
                break;
              default:
                setErrorMessage('File could not be uploaded');
            }
          }
        }}
        onReadFailed={(_event, _error, file) => setErrorMessage(`${file.name} could not be read`)}
      />
      <HelperText isLiveRegion>
        <HelperTextItem variant={errorMessage ? 'error' : 'default'}>
          {errorMessage || 'Upload a JSON file no larger than 1 KB'}
        </HelperTextItem>
      </HelperText>
    </>
  );
};
