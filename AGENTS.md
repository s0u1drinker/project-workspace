# AGENTS.md

## О проекте

ProjectWorkspace — монорепозиторий на Bun для управления проектами, задачами, спринтами и событиями.

- `apps/web` — Svelte 5 / SvelteKit / TypeScript / Vite.
- `apps/api` — заготовка API на Fastify и Bun.
- `packages/shared` — зарезервированный пакет для общего кода, пока содержит только `.gitkeep`.

Сейчас основная разработка идёт в `apps/web`. Данные интерфейса хранятся в демонстрационных Svelte-хранилищах в памяти, а API ещё не подключён к фронтенду.

## Команды

Для работы с веб-частью команды выполняются в `apps/web`:

```bash
bun run dev          # dev-сервер
bun run check        # svelte-kit sync + svelte-check
bun run test -- --run
bun run lint
bun run build
```

Для API команды выполняются из корня:

```bash
bun run api:dev
bun run api:test
bun run api:typecheck
```

После изменений в коде запускай как минимум проверку типов и релевантные тесты. Если проверки не удалось запустить, явно сообщи об этом.

## Структура репозитория

- `apps/web/src/routes` — страницы, серверные загрузчики и SvelteKit-эндпоинты.
- `apps/web/src/lib/components` — библиотека компонентов, разбитая по слоям.
- `apps/web/src/lib/stores` — демонстрационные Svelte-хранилища.
- `apps/web/src/lib/constants` — константы приложения и навигации.
- `apps/web/src/lib/assets` и `static` — SVG-иконки и статика.
- `node_modules`, `apps/web/.svelte-kit`, `dist`, `build` — зависимости и сгенерированные артефакты; не редактируй их вручную.

## Архитектура компонентов

Компоненты находятся в `apps/web/src/lib/components`.

Направление зависимостей:

```text
routes → layout → features → common → ui
```

Запрещены обратные зависимости: `ui` не знает о `common`, `common` — о `features`, `features` — о `layout`.

### Слои

- `ui` — базовые визуальные примитивы без бизнес-логики и без обращений к хранилищам, API или навигации приложения:
  `Button`, `Dropdown`, `ErrorText`, `Icon`, `Input`, `Separator`.
- `common` — нейтральные переиспользуемые композиции:
  `Avatar`, `Card`, `Field`, `Form`.
- `layout` — оболочка приложения и компоненты, знающие о маршрутах и навигации:
  `Header`, `Logo`, `Breadcrumbs`, `Navigation`.
- `features` — компоненты конкретных сценариев:
  - `auth` — формы и поля входа и регистрации;
  - `dashboard` — главная панель и её блоки;
  - `session` — меню текущего пользователя и выход.

Новые компоненты сначала остаются локальными для своей фичи. Выносить их в `common` или `ui` стоит только при реальном переиспользовании вне исходной фичи и отсутствии привязки к бизнес-смыслу.

### Алиасы

Алиасы объявлены в `apps/web/svelte.config.ts`:

- `$ui` → `apps/web/src/lib/components/ui`
- `$common` → `apps/web/src/lib/components/common`
- `$layout` → `apps/web/src/lib/components/layout`
- `$features` → `apps/web/src/lib/components/features`
- `$components` → `apps/web/src/lib/components` — корневой barrel, предназначенный для внешнего кода
- `$constants` → `apps/web/src/lib/constants`
- `$stores` → `apps/web/src/lib/stores`

Стандартные алиасы SvelteKit (`$lib`, `$app/...`) используются как обычно.

### Правила импортов

- Корневой `$components` допустим в страницах, маршрутах и других внешних потребителях. Внутри `src/lib/components` импортировать из `$components` нельзя.
- Нельзя импортировать из агрегирующего barrel-файла собственного слоя или собственной фичи: это создаёт циклические зависимости.
- `ui` использует для своих компонентов узкие точки входа: например, `$ui/Icon`, `$ui/Button`.
- `common` может использовать `$ui`. Соседние компоненты `common` подключаются напрямую или через их узкие папки.
- `features/*` могут использовать `$ui` и `$common`, а внутри фичи — её узкие подпапки, например `$features/session/UserButton`, `$features/auth/field`. Корневой `$features` и barrel собственной фичи внутри неё самой использовать нельзя.
- `layout` может использовать `$ui` и нижележащие виджеты фич, например `$features/session`. Barrel `$layout` внутри самого `layout` использовать нельзя.
- Внутри одной папки допустимы относительные импорты конкретных файлов и типов: `./Component.svelte`, `./types`.
- Типовые импорты не должны создавать runtime-циклы; при сомнении указывай конкретный файл.

### Текущая структура компонентов

```text
apps/web/src/lib/components/
├── index.ts                         # публичный barrel для внешних потребителей
├── ui/
│   ├── Button/
│   ├── Dropdown/
│   ├── ErrorText/
│   ├── Icon/
│   ├── Input/
│   └── Separator/
├── common/
│   ├── Avatar/
│   ├── Card/
│   ├── Field/
│   └── Form/
├── layout/
│   ├── Header/
│   ├── Logo/
│   ├── Breadcrumbs/
│   └── Navigation/
└── features/
    ├── auth/
    │   ├── field/
    │   └── form/
    ├── dashboard/
    │   ├── blocks/
    │   ├── constants/
    │   └── types/
    └── session/
        ├── ButtonLogout/
        ├── UserButton/
        ├── UserIdentity/
        ├── UserInfo/
        ├── UserMenu/
        └── UserNavigation/
```

Каждая папка компонента или логической группы содержит `index.ts` для реэкспорта. Например, у `layout/Navigation` есть `Navigation.svelte`, `NavigationDesktop.svelte`, `NavigationMobile.svelte`, `Navigation.types.ts` и `index.ts`.

## Правила изменений

- Соблюдай слои и направление импортов; не обходи их относительными путями в обход алиасов.
- При перемещении компонентов меняй только пути и импорты, если задача явно не требует изменения поведения.
- Не дублируй бизнес-логику в `ui`, `common` и `layout`.
- Не коммить `.env` и другие локальные секреты.
- При изменении структуры слоёв, алиасов или публичных экспортов обновляй этот файл.
