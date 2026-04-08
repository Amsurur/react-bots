import SelectLang from '@/src/SelectLang';
import { getTranslations } from 'next-intl/server';

export default async function HomePage() {
    const t = await getTranslations('HomePage');

    return <div>
        <h1>


            {t('title')}About</h1>;
    </div>
}