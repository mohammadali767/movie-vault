import type { AccountProps } from '../types';
import { useState } from 'react';
import ProfileForm from '../components/ProfileForm';
import PageSection from '../components/PageSection';
import ConfirmDialog from '@/components/ConfirmDialog';

export default function Account({ profile, onSaveProfile, onDeleteAccount, }: AccountProps){

    const [ showDialog, setShowDialog ] = useState(false);
    const [ formKey, setFormKey ] = useState(0); // used to reset the state for the ProfileComponent

    const handleDeleteAccount = () => {
        onDeleteAccount();
        setShowDialog(false);
        setFormKey(previousKey => previousKey + 1);
    }

    return (
        <>
            <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
                My account
            </h1>

            <p className="text-slate-300">
                Manage your local profile. Your information is saved
                in this browser.
            </p>

            <PageSection>
                <PageSection.Header>
                    <h2 className="text-xl font-semibold">
                        Profile information
                    </h2>
                </PageSection.Header>

                <PageSection.Body>
                    <ProfileForm
                        key={formKey}
                        profile={profile}
                        onSave={onSaveProfile}
                    />
                </PageSection.Body>
            </PageSection>

            {
                profile && (
                    <PageSection>
                        <PageSection.Header>
                            <h2 className="text-xl font-semibold">
                                Delete account
                            </h2>
                        </PageSection.Header>

                        <PageSection.Body>
                            <p>
                                This clears your local profile and saved movies.
                            </p>

                            <div>
                                <button type="button" className="cursor-pointer rounded-lg bg-red-700 px-4 py-2.5 
                                font-bold text-white hover:bg-red-600" onClick={() => setShowDialog(true)}>
                                    Delete account
                                </button>
                            </div>
                        </PageSection.Body>
                    </PageSection>
                )
            }

            {
                showDialog && (
                    <ConfirmDialog onCancel={() => setShowDialog(false)} onConfirm={handleDeleteAccount}/>
                )
            }
        </>
    );
}
