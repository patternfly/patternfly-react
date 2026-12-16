import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';

import { css } from '../../../../../react-styles/dist/js';
import styles from '@patternfly/react-styles/css/components/Backdrop/backdrop';

import { Modal } from '../Modal';
import { MenuToggle } from '../../MenuToggle';
import { Select, SelectList, SelectOption } from '../../Select';
import { KeyTypes } from '../../../../helpers';

jest.spyOn(document, 'createElement');
jest.spyOn(document.body, 'addEventListener');

const props = {
  onClose: jest.fn(),
  isOpen: false,
  children: 'modal content'
};

const target = document.createElement('div');

const ModalWithSiblings = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [isModalMounted, setIsModalMounted] = useState(true);
  const modalProps = { ...props, isOpen, appendTo: target, onClose: () => setIsOpen(false) };

  return (
    <>
      <aside>Aside sibling</aside>
      <article>Section sibling</article>
      {isModalMounted && (
        <Modal {...modalProps}>
          <button onClick={() => setIsModalMounted(false)}>Unmount Modal</button>
        </Modal>
      )}
    </>
  );
};

const ModalWithAdjacentModal = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [isModalMounted, setIsModalMounted] = useState(true);
  const modalProps = { ...props, isOpen, appendTo: target, onClose: () => setIsOpen(false) };

  return (
    <>
      <aside>Aside sibling</aside>
      <article>Section sibling</article>
      {isModalMounted && (
        <>
          <Modal {...modalProps}>
            <button onClick={() => setIsModalMounted(false)}>Unmount Modal</button>
          </Modal>
          <Modal isOpen={false} onClose={() => {}}>
            Modal closed for test
          </Modal>
          <Modal isOpen={false} onClose={() => {}}>
            modal closed for test
          </Modal>
        </>
      )}
    </>
  );
};

const MultipleOpenModals = () => {
  const [isFirstOpen, setIsFirstOpen] = useState(true);
  const [isSecondOpen, setIsSecondOpen] = useState(false);

  return (
    <>
      <aside>Aside sibling</aside>
      <Modal isOpen={isFirstOpen} appendTo={target} onClose={() => setIsFirstOpen(false)} aria-label="First modal">
        <button onClick={() => setIsSecondOpen(true)}>Open second modal</button>
      </Modal>
      <Modal isOpen={isSecondOpen} appendTo={target} onClose={() => setIsSecondOpen(false)} aria-label="Second modal">
        Second modal content
      </Modal>
    </>
  );
};

describe('Modal', () => {
  beforeEach(() => {
    Modal.openModalStacks = new Map();
  });

  test('Modal creates a container element once for div', () => {
    render(<Modal {...props} />);
    expect(document.createElement).toHaveBeenCalledWith('div');
  });

  test('modal closes with escape', async () => {
    const user = userEvent.setup();

    render(<Modal {...props} isOpen appendTo={document.body} aria-label="modal-div" />);

    await user.type(screen.getByLabelText('modal-div'), `{${KeyTypes.Escape}}`);
    expect(props.onClose).toHaveBeenCalled();
  });

  test('modal does not call onClose for esc key if it is not open', () => {
    render(<Modal {...props} />);
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(props.onClose).not.toHaveBeenCalled();
  });

  test('modal has body backdropOpen class when open', () => {
    render(<Modal {...props} isOpen />);
    expect(document.body).toHaveClass(css(styles.backdropOpen));
  });

  test('modal has animations enabled by default', () => {
    render(<Modal {...props} isOpen />);
    const backdrop = screen.getByText('modal content').closest(`.${styles.backdrop}`);

    expect(backdrop).toHaveClass(styles.modifiers.animate, styles.modifiers.show);
  });

  test('modal animations can be explicitly disabled', () => {
    render(<Modal {...props} isOpen hasAnimations={false} />);
    const backdrop = screen.getByText('modal content').closest(`.${styles.backdrop}`);

    expect(backdrop).not.toHaveClass(styles.modifiers.animate, styles.modifiers.show);
  });

  test('modal has no body backdropOpen class when not open', () => {
    render(<Modal {...props} />);
    expect(document.body).not.toHaveClass(css(styles.backdropOpen));
  });

  test('modal shows the close button when onClose prop is passed (true by default)', () => {
    render(<Modal {...props} isOpen />);
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
  });

  test('modal does not show the close button when onClose not passed', () => {
    render(
      <Modal isOpen disableFocusTrap>
        No close button{' '}
      </Modal>
    );
    expect(screen.queryByRole('button', { name: 'Close' })).toBeNull();
  });

  test('modal sibling sweep clears stale aria-hidden on popper portal roots', async () => {
    const user = userEvent.setup();
    const appendTarget = document.createElement('div');
    document.body.appendChild(appendTarget);

    const ModalWithUpdate = () => {
      const [tick, setTick] = useState(0);
      return (
        <>
          <Modal isOpen appendTo={appendTarget} onClose={() => {}} aria-label="Modal with portaled menu">
            <button type="button" onClick={() => setTick((value) => value + 1)}>
              Bump {tick}
            </button>
          </Modal>
        </>
      );
    };

    render(<ModalWithUpdate />);

    const menu = document.createElement('div');
    menu.setAttribute('data-pf-popper-root', '');
    menu.setAttribute('aria-hidden', 'true');
    appendTarget.appendChild(menu);

    await user.click(screen.getByRole('button', { name: /Bump/ }));

    expect(menu).not.toHaveAttribute('aria-hidden');

    appendTarget.removeChild(menu);
    document.body.removeChild(appendTarget);
  });

  test('modal sibling sweep clears stale aria-hidden when only data-popper-placement is set', async () => {
    const user = userEvent.setup();
    const appendTarget = document.createElement('div');
    document.body.appendChild(appendTarget);

    const ModalWithUpdate = () => {
      const [tick, setTick] = useState(0);
      return (
        <Modal isOpen appendTo={appendTarget} onClose={() => {}} aria-label="Modal with portaled menu">
          <button type="button" onClick={() => setTick((value) => value + 1)}>
            Bump {tick}
          </button>
        </Modal>
      );
    };

    render(<ModalWithUpdate />);

    const menu = document.createElement('div');
    menu.setAttribute('data-popper-placement', 'bottom-start');
    menu.setAttribute('aria-hidden', 'true');
    appendTarget.appendChild(menu);

    await user.click(screen.getByRole('button', { name: /Bump/ }));

    expect(menu).not.toHaveAttribute('aria-hidden');

    appendTarget.removeChild(menu);
    document.body.removeChild(appendTarget);
  });

  test('modal does not aria-hidden popper portal roots before data-popper-placement is set', async () => {
    const user = userEvent.setup();
    const appendTarget = document.createElement('div');
    document.body.appendChild(appendTarget);

    const ModalWithUpdate = () => {
      const [tick, setTick] = useState(0);
      return (
        <Modal isOpen appendTo={appendTarget} onClose={() => {}} aria-label="Modal with portaled menu">
          <button type="button" onClick={() => setTick((value) => value + 1)}>
            Bump {tick}
          </button>
        </Modal>
      );
    };

    render(<ModalWithUpdate />);

    const menu = document.createElement('div');
    menu.setAttribute('data-pf-popper-root', '');
    appendTarget.appendChild(menu);

    await user.click(screen.getByRole('button', { name: /Bump 0/ }));

    expect(menu).not.toHaveAttribute('aria-hidden');

    appendTarget.removeChild(menu);
    document.body.removeChild(appendTarget);
  });

  test('modal adds aria-hidden attribute to its siblings when open', () => {
    render(<ModalWithSiblings />, { container: document.body.appendChild(target) });

    const asideSibling = screen.getByRole('complementary', { hidden: true });
    const articleSibling = screen.getByRole('article', { hidden: true });

    expect(asideSibling).toHaveAttribute('aria-hidden');
    expect(articleSibling).toHaveAttribute('aria-hidden');
  });

  test('modal removes the aria-hidden attribute from its siblings when closed', async () => {
    const user = userEvent.setup();

    render(<ModalWithSiblings />, { container: document.body.appendChild(target) });

    const asideSibling = screen.getByRole('complementary', { hidden: true });
    const articleSibling = screen.getByRole('article', { hidden: true });
    const closeButton = screen.getByRole('button', { name: 'Close' });

    expect(articleSibling).toHaveAttribute('aria-hidden');
    expect(asideSibling).toHaveAttribute('aria-hidden');

    await user.click(closeButton);

    expect(articleSibling).not.toHaveAttribute('aria-hidden');
    expect(asideSibling).not.toHaveAttribute('aria-hidden');
  });

  test('modal removes the aria-hidden attribute from its siblings when unmounted', async () => {
    const user = userEvent.setup();

    render(<ModalWithSiblings />, { container: document.body.appendChild(target) });

    const asideSibling = screen.getByRole('complementary', { hidden: true });
    const articleSibling = screen.getByRole('article', { hidden: true });
    const unmountButton = screen.getByRole('button', { name: 'Unmount Modal' });

    expect(asideSibling).toHaveAttribute('aria-hidden');
    expect(articleSibling).toHaveAttribute('aria-hidden');

    await user.click(unmountButton);

    expect(asideSibling).not.toHaveAttribute('aria-hidden');
    expect(articleSibling).not.toHaveAttribute('aria-hidden');
  });

  test('modal siblings have the aria-hidden attribute when it has adjacent modals', async () => {
    const user = userEvent.setup();

    render(<ModalWithAdjacentModal />, { container: document.body.appendChild(target) });

    const asideSibling = screen.getByRole('complementary', { hidden: true });
    const articleSibling = screen.getByRole('article', { hidden: true });
    const unmountButton = screen.getByRole('button', { name: 'Unmount Modal' });

    expect(asideSibling).toHaveAttribute('aria-hidden');
    expect(articleSibling).toHaveAttribute('aria-hidden');

    await user.click(unmountButton);

    expect(asideSibling).not.toHaveAttribute('aria-hidden');
    expect(articleSibling).not.toHaveAttribute('aria-hidden');
  });

  test('Modal can add id to focus trap correctly for use with dropdowns', () => {
    render(<Modal focusTrapId="focus-trap" isOpen onClose={jest.fn()} children="modal content" />);
    expect(screen.getByRole('dialog', { name: /modal content/i }).parentElement).toHaveAttribute('id', 'focus-trap');
    expect(screen.getByRole('dialog', { name: /modal content/i }).parentElement).toHaveAttribute(
      'class',
      'pf-v6-l-bullseye'
    );
  });

  test('backdropOpen class remains when closing one of multiple open modals', async () => {
    const user = userEvent.setup();

    render(<MultipleOpenModals />, { container: document.body.appendChild(target) });

    await user.click(screen.getByRole('button', { name: 'Open second modal' }));

    expect(target).toHaveClass(css(styles.backdropOpen));

    const closeButtons = screen.getAllByRole('button', { name: 'Close', hidden: true });
    await user.click(closeButtons[closeButtons.length - 1]);

    expect(target).toHaveClass(css(styles.backdropOpen));
  });

  test('backdropOpen class is removed when all modals are closed', async () => {
    const user = userEvent.setup();

    render(<MultipleOpenModals />, { container: document.body.appendChild(target) });

    await user.click(screen.getByRole('button', { name: 'Open second modal' }));

    const closeButtons = screen.getAllByRole('button', { name: 'Close', hidden: true });
    await user.click(closeButtons[closeButtons.length - 1]);
    await user.click(screen.getByRole('button', { name: 'Close' }));

    expect(target).not.toHaveClass(css(styles.backdropOpen));
  });

  test('only the most recent modal does not have aria-hidden when multiple modals are open', async () => {
    const user = userEvent.setup();

    render(<MultipleOpenModals />, { container: document.body.appendChild(target) });

    const firstBackdrop = screen.getByLabelText('First modal').closest('[class*="backdrop"]');

    await user.click(screen.getByRole('button', { name: 'Open second modal' }));

    const secondBackdrop = screen.getByLabelText('Second modal').closest('[class*="backdrop"]');

    expect(firstBackdrop).toHaveAttribute('aria-hidden', 'true');
    expect(secondBackdrop).not.toHaveAttribute('aria-hidden');
  });

  test('closing the active modal reveals the previous modal', async () => {
    const user = userEvent.setup();

    render(<MultipleOpenModals />, { container: document.body.appendChild(target) });

    await user.click(screen.getByRole('button', { name: 'Open second modal' }));

    const firstBackdrop = screen
      .getByLabelText('First modal', { selector: '[role="dialog"]' })
      .closest('[class*="backdrop"]');

    expect(firstBackdrop).toHaveAttribute('aria-hidden', 'true');

    const closeButtons = screen.getAllByRole('button', { name: 'Close', hidden: true });
    await user.click(closeButtons[closeButtons.length - 1]);

    expect(firstBackdrop).not.toHaveAttribute('aria-hidden');
  });

  test('modals with different appendTo targets have independent stacks', async () => {
    const user = userEvent.setup();
    const targetA = document.createElement('div');
    const targetB = document.createElement('div');
    document.body.appendChild(targetA);
    document.body.appendChild(targetB);

    const siblingA = document.createElement('aside');
    siblingA.textContent = 'Sibling A';
    targetA.appendChild(siblingA);

    const siblingB = document.createElement('aside');
    siblingB.textContent = 'Sibling B';
    targetB.appendChild(siblingB);

    const DistinctTargetModals = () => {
      const [isAOpen, setIsAOpen] = useState(true);
      const [isBOpen, setIsBOpen] = useState(true);

      return (
        <>
          <Modal isOpen={isAOpen} appendTo={targetA} onClose={() => setIsAOpen(false)} aria-label="Modal A">
            Modal A content
          </Modal>
          <Modal isOpen={isBOpen} appendTo={targetB} onClose={() => setIsBOpen(false)} aria-label="Modal B">
            Modal B content
          </Modal>
        </>
      );
    };

    render(<DistinctTargetModals />);

    expect(siblingA).toHaveAttribute('aria-hidden', 'true');
    expect(siblingB).toHaveAttribute('aria-hidden', 'true');
    expect(targetA).toHaveClass(css(styles.backdropOpen));
    expect(targetB).toHaveClass(css(styles.backdropOpen));

    const closeButtons = screen.getAllByRole('button', { name: 'Close', hidden: true });
    await user.click(closeButtons[1]);

    expect(targetB).not.toHaveClass(css(styles.backdropOpen));
    expect(siblingB).not.toHaveAttribute('aria-hidden');

    expect(targetA).toHaveClass(css(styles.backdropOpen));
    expect(siblingA).toHaveAttribute('aria-hidden', 'true');

    document.body.removeChild(targetA);
    document.body.removeChild(targetB);
  });

  test('portaled select menu in an open modal is not aria-hidden when the modal re-renders on menu open (#12751)', async () => {
    const user = userEvent.setup();

    const ModalWithSelect = () => {
      const [modalOpen] = useState(true);
      const [menuOpen, setMenuOpen] = useState(false);

      return (
        <Modal isOpen={modalOpen} onClose={() => {}} aria-labelledby="credential-modal-title">
          <h2 id="credential-modal-title">Create credential</h2>
          <Select
            isOpen={menuOpen}
            onOpenChange={setMenuOpen}
            toggle={(toggleRef) => (
              <MenuToggle
                ref={toggleRef}
                isExpanded={menuOpen}
                onClick={() => setMenuOpen((isOpen) => !isOpen)}
                aria-label="Credential type"
              >
                Credential type
              </MenuToggle>
            )}
          >
            <SelectList aria-label="Credential type options">
              <SelectOption value="HTTP Bearer Token">HTTP Bearer Token</SelectOption>
            </SelectList>
          </Select>
        </Modal>
      );
    };

    render(<ModalWithSelect />);

    await user.click(screen.getByRole('button', { name: 'Credential type' }));

    expect(screen.getByRole('listbox', { name: 'Credential type options' })).toBeVisible();

    const portaledMenu = Array.from(document.body.children).find((child) =>
      child.className?.toString().includes('pf-v6-c-menu')
    );
    expect(portaledMenu).toBeDefined();
    expect(portaledMenu).toHaveAttribute('data-pf-popper-root');
    expect(portaledMenu).not.toHaveAttribute('aria-hidden');
  });

  test('unmounting a never-opened modal with a custom target does not leak a stack entry', () => {
    const customTarget = document.createElement('div');
    document.body.appendChild(customTarget);

    const { unmount } = render(
      <Modal isOpen={false} appendTo={customTarget} onClose={() => {}}>
        Never opened
      </Modal>
    );

    unmount();

    expect(Modal.openModalStacks.has(customTarget)).toBe(false);

    document.body.removeChild(customTarget);
  });
});
