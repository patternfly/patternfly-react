import { render, screen, act, fireEvent, waitFor } from '@testing-library/react';
import { CodeEditor, Language } from '../CodeEditor';
import styles from '@patternfly/react-styles/css/components/CodeEditor/code-editor';

jest.mock('@monaco-editor/react', () =>
  jest.fn((props: any) => <div data-testid="mock-editor" data-theme={props.theme} data-value={props.value}></div>)
);

test('Matches snapshot without props', () => {
  const { asFragment } = render(<CodeEditor code="test" />);
  expect(asFragment()).toMatchSnapshot();
});

test('Matches snapshot with control buttons enabled', () => {
  const { asFragment } = render(<CodeEditor isUploadEnabled isDownloadEnabled isCopyEnabled code="test" />);
  expect(asFragment()).toMatchSnapshot();
});

test(`Renders with default classes ${styles.codeEditor}, ${styles.codeEditorCode}`, () => {
  render(<CodeEditor />);
  expect(screen.getByTestId('mock-editor').parentElement).toHaveClass(styles.codeEditorCode);
  expect(screen.getByTestId('mock-editor').parentElement?.parentElement?.parentElement).toHaveClass(styles.codeEditor);
});

test('Renders custom class when className is passed', () => {
  render(<CodeEditor className="custom" />);
  expect(screen.getByTestId('mock-editor').parentElement?.parentElement?.parentElement).toHaveClass('custom');
});

test(`Renders with ${styles.modifiers.readOnly} when isReadOnly = true`, () => {
  render(<CodeEditor isReadOnly />);
  expect(screen.getByTestId('mock-editor').parentElement?.parentElement?.parentElement).toHaveClass(
    styles.modifiers.readOnly
  );
});

test(`Renders with ${styles.codeEditorMain} when isUploadEnabled = true`, () => {
  render(<CodeEditor isUploadEnabled code="test" />);
  expect(screen.getByTestId('mock-editor').parentElement?.parentElement).toHaveClass(styles.codeEditorMain);
});

test(`Renders with empty state when code = undefined`, () => {
  render(<CodeEditor emptyState={<div>empty</div>} />);
  expect(screen.getByText('empty')).toBeInTheDocument();
});

test(`Renders with empty state when isUploadEnabled = true and code = undefined`, () => {
  render(<CodeEditor emptyState={<div>empty</div>} isUploadEnabled />);
  expect(screen.getByText('empty')).toBeInTheDocument();
});

test(`Renders with language label when isLanguageLabelVisible`, () => {
  render(<CodeEditor isLanguageLabelVisible language={Language.java} />);
  expect(screen.getByText('JAVA')).toBeInTheDocument();
});

test(`Renders with custom controls when customControls is passed`, () => {
  render(<CodeEditor customControls={<div>control</div>} />);
  expect(screen.getByText('control')).toBeInTheDocument();
});

test(`Renders with custom header content when headerMainContent is passed`, () => {
  render(<CodeEditor headerMainContent="header content" />);
  expect(screen.getByText('header content')).toBeInTheDocument();
});

test(`Renders with shortcuts when shortcutsPopoverButtonText is passed`, () => {
  render(
    <CodeEditor shortcutsPopoverButtonText="shortcuts-button" shortcutsPopoverProps={{ bodyContent: 'shortcuts' }} />
  );
  expect(screen.getByText('shortcuts-button')).toBeInTheDocument();
  act(() => {
    screen.getByText('shortcuts-button').click();
  });
  expect(screen.getByText('shortcuts')).toBeInTheDocument();
});

test('Uses pf-v6-theme-light by default', () => {
  render(<CodeEditor code="test" />);
  expect(screen.getByTestId('mock-editor')).toHaveAttribute('data-theme', 'pf-v6-theme-light');
});

test('Uses pf-v6-theme-dark when isDarkTheme is true', () => {
  render(<CodeEditor isDarkTheme code="test" />);
  expect(screen.getByTestId('mock-editor')).toHaveAttribute('data-theme', 'pf-v6-theme-dark');
});

test('Uses hc-light when isHighContrast is true', () => {
  render(<CodeEditor isHighContrastTheme code="test" />);
  expect(screen.getByTestId('mock-editor')).toHaveAttribute('data-theme', 'hc-light');
});

test('Uses hc-black when both isHighContrast and isDarkTheme are true', () => {
  render(<CodeEditor isHighContrastTheme isDarkTheme code="test" />);
  expect(screen.getByTestId('mock-editor')).toHaveAttribute('data-theme', 'hc-black');
});

describe('File upload', () => {
  const file = new File(['uploaded'], 'test.txt', { type: 'text/plain' });
  const readError = new DOMException('Could not read file', 'NotReadableError');
  let consoleError: jest.SpyInstance;

  const uploadFiles = (container: HTMLElement, files: File[]) =>
    fireEvent.change(container.querySelector('input[type="file"]') as HTMLInputElement, { target: { files } });

  const mockReadFailure = () =>
    jest.spyOn(FileReader.prototype, 'readAsText').mockImplementation(function (this: FileReader) {
      Object.defineProperty(this, 'error', { value: readError });
      this.onerror?.(new ProgressEvent('error') as ProgressEvent<FileReader>);
    });

  beforeEach(() => {
    consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('Loads an accepted file and calls dropzoneProps.onDropAccepted', async () => {
    const onDropAccepted = jest.fn();
    const onCodeChange = jest.fn();
    const { container } = render(
      <CodeEditor isUploadEnabled code="test" onCodeChange={onCodeChange} dropzoneProps={{ onDropAccepted }} />
    );
    uploadFiles(container, [file]);

    await waitFor(() => expect(screen.getByTestId('mock-editor')).toHaveAttribute('data-value', 'uploaded'));
    expect(onDropAccepted).toHaveBeenCalledWith([file], expect.anything());
    expect(onCodeChange).toHaveBeenCalledTimes(1);
    expect(onCodeChange).toHaveBeenCalledWith('uploaded');
  });

  test('Calls dropzoneProps.onDropRejected instead of logging when a file is rejected', async () => {
    const onDropRejected = jest.fn();
    const { container } = render(
      <CodeEditor isUploadEnabled code="test" dropzoneProps={{ maxSize: 1, onDropRejected }} />
    );
    uploadFiles(container, [file]);

    await waitFor(() => expect(onDropRejected).toHaveBeenCalledTimes(1));
    expect(onDropRejected).toHaveBeenCalledWith(
      [{ file, errors: [expect.objectContaining({ code: 'file-too-large' })] }],
      expect.anything()
    );
    expect(consoleError).not.toHaveBeenCalled();
    expect(screen.getByTestId('mock-editor')).toHaveAttribute('data-value', 'test');
  });

  test('Logs an error when a file is rejected and dropzoneProps.onDropRejected is not passed', async () => {
    const { container } = render(<CodeEditor isUploadEnabled code="test" dropzoneProps={{ maxSize: 1 }} />);
    uploadFiles(container, [file]);

    await waitFor(() => expect(consoleError).toHaveBeenCalledWith('There was an error accepting that dropped file'));
  });

  test('Calls onReadFailed instead of logging and keeps the existing code when a file cannot be read', async () => {
    mockReadFailure();
    const onReadFailed = jest.fn();
    const onCodeChange = jest.fn();
    const { container } = render(
      <CodeEditor isUploadEnabled code="test" onCodeChange={onCodeChange} onReadFailed={onReadFailed} />
    );
    uploadFiles(container, [file]);

    await waitFor(() => expect(onReadFailed).toHaveBeenCalledTimes(1));
    expect(onReadFailed).toHaveBeenCalledWith(expect.anything(), readError, file);
    expect(consoleError).not.toHaveBeenCalled();
    expect(onCodeChange).not.toHaveBeenCalled();
    expect(screen.getByTestId('mock-editor')).toHaveAttribute('data-value', 'test');
  });

  test('Logs an error when a file cannot be read and onReadFailed is not passed', async () => {
    mockReadFailure();
    const { container } = render(<CodeEditor isUploadEnabled code="test" />);
    uploadFiles(container, [file]);

    await waitFor(() => expect(consoleError).toHaveBeenCalledWith('error', readError));
  });
});
