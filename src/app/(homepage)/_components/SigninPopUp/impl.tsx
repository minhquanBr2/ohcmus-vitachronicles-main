'use client';
import { useAuth, useHomepage } from '@contexts';
import {
    FloatingFocusManager,
    FloatingOverlay,
    FloatingPortal,
    useClick,
    useDismiss,
    useFloating,
    useId,
    useInteractions,
    useRole,
    useTransitionStyles,
} from '@floating-ui/react';
import { Loading, SearchField } from '@shared-components';
import { useCallback, useEffect, useRef, useState } from 'react';
import { SigninLogo } from './SigninLogo';
import './styles.sass';
import { SigninPopUpProps } from './types';

export function SigninPopUp({ open, onClose }: SigninPopUpProps) {
    const { signin, loadingSignIn } = useAuth();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const describedById = useId();
    const labeledById = useId();
    const signinPopUpRef = useRef<HTMLDivElement>(null);

    const onOpenChange = useCallback(
        (open: boolean) => {
            if (!open) {
                onClose();
            }
        },
        [onClose],
    );

    const { refs, context } = useFloating({
        open: open || loadingSignIn,
        onOpenChange,
    });

    const click = useClick(context);
    const dismiss = useDismiss(context, {
        outsidePressEvent: 'mousedown',
        escapeKey: true,
    });
    const role = useRole(context, {
        role: 'dialog',
    });

    const { getFloatingProps } = useInteractions([click, dismiss, role]);
    const { isMounted, styles } = useTransitionStyles(context, {
        duration: 200,
        initial: {
            opacity: 0,
            transform: 'translateY(100%)',
        },
        close: {
            opacity: 0,
            transform: 'translateY(100%)',
        },
        common: {
            transformOrigin: 'bottom',
        },
    });

    // useEffect(() => {
    //     const handleKeyDown = (e: globalThis.KeyboardEvent) => {
    //         if (e.key === 'Enter' && open ) {
    //             signin(username, password);
    //         }
    //     };
    //     document.addEventListener('keydown', handleKeyDown);
    // }, [username, password]);

    return (
        isMounted && (
            <FloatingPortal>
                <FloatingOverlay
                    className='signin-overlay'
                    lockScroll
                    style={{
                        overflow: 'hidden'
                    }}
                >
                    <FloatingFocusManager
                        modal={true}
                        context={context}
                        initialFocus={-1}
                    >
                        <div
                            className="signin-wrapper"
                            ref={refs.setFloating}
                            {...getFloatingProps()}
                        >
                            <div
                                ref={signinPopUpRef}
                                className={`signin ${loadingSignIn && 'signin--loading'}`}
                                aria-describedby={describedById}
                                aria-label={labeledById}
                                style={styles}
                            >
                                <SigninLogo />
                                <SearchField
                                    placeholder='Username'
                                    className='signin__input-field'
                                    value={username}
                                    onChange={setUsername}
                                />

                                <SearchField
                                    type='password'
                                    placeholder='Password'
                                    className='signin__input-field'
                                    value={password}
                                    onChange={setPassword}
                                />
                                <button
                                    className='signin__login-btn'
                                    onClick={() => signin(username, password)}
                                >
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" color='white'>
                                        <path d="M15 3H16.2C17.8802 3 18.7202 3 19.362 3.32698C19.9265 3.6146 20.3854 4.07354 20.673 4.63803C21 5.27976 21 6.11985 21 7.8V16.2C21 17.8802 21 18.7202 20.673 19.362C20.3854 19.9265 19.9265 20.3854 19.362 20.673C18.7202 21 17.8802 21 16.2 21H15M10 7L15 12M15 12L10 17M15 12L3 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <span>
                                        Sign in
                                    </span>

                                    <div className='signin__loading'>
                                        <Loading />
                                    </div>
                                </button>
                            </div>
                        </div>
                    </FloatingFocusManager>
                </FloatingOverlay>
            </FloatingPortal>
        )
    );
}