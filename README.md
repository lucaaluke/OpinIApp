<<<<<<< ours
# OpinIA

Frontend Svelte/Vite e app Capacitor per iPhone con iOS 16.4 o successivo. Il progetto iOS usa Swift Package Manager. Codemagic esegue compilazione nativa, firma e caricamento su App Store Connect sui propri Mac.

## Sviluppo e build locale

Usa Node.js 22.12 o successivo. Il workflow usa Node.js 24.22.0.

```sh
npm ci
npm run dev
```

`npm run build` genera `dist/`. `npm run ios:sync` rigenera `dist/` e lo copia nel progetto iOS con la configurazione Capacitor. Questi comandi funzionano senza Xcode. La cartella `ios/` contiene il progetto nativo da versionare. `dist/` e i file copiati da Capacitor vengono rigenerati a ogni build.

## Prima distribuzione su TestFlight

Serve un team con iscrizione attiva all’Apple Developer Program. I passaggi per App ID e profilo richiedono il ruolo Account Holder o Admin su Apple Developer. Per configurare le credenziali serve il ruolo Admin nel team Codemagic.

1. **Registra il Bundle ID.** In Apple Developer, apri **Certificates, Identifiers & Profiles → Identifiers → + → App IDs → App**. Seleziona **Explicit**, inserisci `com.lucaaluke.opinia` e completa con **Continue → Register**. Se usi un Bundle ID già registrato per OpinIA, riporta lo stesso valore in `capacitor.config.json`, in entrambe le configurazioni `PRODUCT_BUNDLE_IDENTIFIER` di `ios/App/App.xcodeproj/project.pbxproj` e in `codemagic.yaml`. [Guida Apple](https://developer.apple.com/help/account/identifiers/register-an-app-id/)
2. **Crea la scheda dell’app.** In App Store Connect, apri **Apps → + → New App**. Seleziona **iOS**, usa **OpinIA** come nome, **Italiano** come lingua principale, il Bundle ID del passaggio precedente e uno SKU a tua scelta, per esempio `opinia-ios`. Se la scheda esiste già, usa quella associata allo stesso Bundle ID. [Guida Apple](https://developer.apple.com/help/app-store-connect/create-an-app-record/add-a-new-app/)
3. **Collega GitHub.** Fai commit e push delle modifiche sul branch da compilare, includendo `ios/`, `capacitor.config.json`, `codemagic.yaml` e il lockfile npm. In Codemagic, apri **Applications → Add application**, seleziona il team e scegli **GitHub**. Se richiesto, usa **Authorize integration → Install GitHub App** e abilita l’accesso a `lucaaluke/OpinIApp`. Seleziona il repository, scegli **iOS** come tipo di progetto e fai clic su **Finish: Add application**. Il file `codemagic.yaml` si trova nella radice del repository. [Guida Codemagic](https://docs.codemagic.io/getting-started/adding-apps/)
4. **Salva la chiave API in Codemagic.** In App Store Connect apri **Users and Access → Integrations → App Store Connect API → Team Keys**, genera una chiave con ruolo **App Manager** e scarica il file `.p8`. In Codemagic, nello stesso team dell’app, apri **Team settings → Team integrations → Developer Portal → Manage keys → Add key**. Imposta il nome a `opinia-app-store-connect`, inserisci **Issuer ID** e **Key ID**, carica il `.p8` e salva. Il workflow usa il nome dell’integrazione per autenticarsi. [Guida Codemagic](https://docs.codemagic.io/yaml-code-signing/signing-ios/)
5. **Aggiungi il certificato di distribuzione.** In Codemagic apri **Team settings → Code signing identities → iOS certificates → Generate certificate**. Usa un nome come `opinia-distribution`, scegli **Apple Distribution**, seleziona la chiave del passaggio 4 e conferma con **Create certificate**. Se hai già un certificato valido con chiave privata, puoi caricare il `.p12` e l’eventuale password in questa sezione. [Guida Codemagic](https://docs.codemagic.io/yaml-code-signing/signing-ios/)
6. **Aggiungi il profilo App Store Connect.** In Apple Developer apri **Certificates, Identifiers & Profiles → Profiles → +**, seleziona **Distribution → App Store Connect**, scegli l’App ID di OpinIA e il certificato del passaggio 5. Assegna un nome al profilo, genera e scarica il `.mobileprovision`. Caricalo in **Codemagic → Team settings → Code signing identities → iOS provisioning profiles**. Codemagic seleziona profilo e certificato in base alla distribuzione `app_store` e al Bundle ID. [Guida Apple](https://developer.apple.com/help/account/provisioning-profiles/create-an-app-store-provisioning-profile/) · [Guida Codemagic](https://docs.codemagic.io/yaml-code-signing/signing-ios/)
7. **Avvia la build.** In Codemagic apri l’app e fai clic su **Start new build**. Seleziona il branch con le modifiche e il workflow **OpinIA iOS TestFlight** (`ios-testflight`). Codemagic esegue `npm ci`, compila e sincronizza il frontend, applica il profilo al progetto, esporta l’IPA firmato e lo carica su App Store Connect. L’IPA è disponibile anche in **Artifacts**.
8. **Distribuisci ai tester.** Dopo l’elaborazione Apple, apri **App Store Connect → OpinIA → TestFlight**. Completa eventuali domande sulla conformità all’esportazione, crea o seleziona un gruppo di tester interni e aggiungi la build. Puoi usare la stessa build per tester esterni seguendo la procedura di revisione beta in TestFlight. [Guida Apple](https://developer.apple.com/help/app-store-connect/test-a-beta-version/add-internal-testers/) · [Guida Codemagic](https://docs.codemagic.io/yaml-publishing/app-store-connect/)

Conserva la chiave API nell’integrazione **Developer Portal** e i file di firma in **Code signing identities** di Codemagic. Il repository contiene il nome dell’integrazione e il Bundle ID.

La versione iOS iniziale è `1.0`. Codemagic calcola il numero di build da `PROJECT_BUILD_NUMBER`. Se riusi una scheda con build precedenti per la stessa versione, imposta una nuova `MARKETING_VERSION` oppure parti da un numero superiore all’ultimo caricato.

## Verifica su iPhone

Dalla prima build TestFlight, controlla l’avvio, la navigazione, le animazioni, il tema e la mappa. La mappa e la ricerca dei luoghi usano i servizi HTTPS esistenti, OpenFreeMap e Photon, e richiedono una connessione.
=======
# Svelte + Vite

This template should help get you started developing with Svelte in Vite.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Svelte](https://marketplace.visualstudio.com/items?itemName=svelte.svelte-vscode).

## Need an official Svelte framework?

Check out [SvelteKit](https://github.com/sveltejs/kit#readme), which is also powered by Vite. Deploy anywhere with its serverless-first approach and adapt to various platforms, with out of the box support for TypeScript, SCSS, and Less, and easily-added support for mdsvex, GraphQL, PostCSS, Tailwind CSS, and more.

## Technical considerations

**Why use this over SvelteKit?**

- It brings its own routing solution which might not be preferable for some users.
- It is first and foremost a framework that just happens to use Vite under the hood, not a Vite app.

This template contains as little as possible to get started with Vite + Svelte, while taking into account the developer experience with regards to HMR and intellisense. It demonstrates capabilities on par with the other `create-vite` templates and is a good starting point for beginners dipping their toes into a Vite + Svelte project.

Should you later need the extended capabilities and extensibility provided by SvelteKit, the template has been structured similarly to SvelteKit so that it is easy to migrate.

**Why include `.vscode/extensions.json`?**

Other templates indirectly recommend extensions via the README, but this file allows VS Code to prompt the user to install the recommended extension upon opening the project.

**Why enable `checkJs` in the JS template?**

It is likely that most cases of changing variable types in runtime are likely to be accidental, rather than deliberate. This provides advanced typechecking out of the box. Should you like to take advantage of the dynamically-typed nature of JavaScript, it is trivial to change the configuration.

**Why is HMR not preserving my local component state?**

HMR state preservation comes with a number of gotchas! It has been disabled by default in both `svelte-hmr` and `@sveltejs/vite-plugin-svelte` due to its often surprising behavior. You can read the details [here](https://github.com/sveltejs/svelte-hmr/tree/master/packages/svelte-hmr#preservation-of-local-state).

If you have state that's important to retain within a component, consider creating an external store which would not be replaced by HMR.

```js
// store.js
// An extremely simple external store
import { writable } from 'svelte/store'
export default writable(0)
```
>>>>>>> theirs
