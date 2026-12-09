# Portfolio Angular — Лабораторная работа №3

Одностраничное портфолио фриланс-разработчика (вариант 1), реализованное на
**Angular 19** по дизайн-системе из Лабораторной работы №1 (тёмная тема,
акцент `#3B82F6`). Приложение построено на модульной архитектуре
(`@NgModule`) с использованием компонентов, сервиса и внедрения
зависимостей.

## Архитектура приложения

```
src/app/
├── app.module.ts              # Корневой модуль приложения (NgModule)
├── app.component.*            # Корневой компонент (Hero, Contact, Footer)
├── header/                    # HeaderComponent — шапка с навигацией
├── project-list/              # ProjectListComponent — список проектов (*ngFor)
├── project-card/              # ProjectCardComponent — карточка проекта (@Input)
└── services/
    └── projects.service.ts    # ProjectsService — mock-данные (DI, providedIn: 'root')
```

### Поток данных

1. `ProjectListComponent` внедряет `ProjectsService` через конструктор
   (Dependency Injection).
2. В `ngOnInit()` компонент получает массив проектов из сервиса
   `getProjects()` и сохраняет его в локальное свойство `projects`.
3. Шаблон списка итерируется по массиву через директиву `*ngFor`
   и передаёт каждый элемент в `ProjectCardComponent` через привязку
   свойства `[project]="project"`.
4. `ProjectCardComponent` принимает данные через декоратор `@Input()`
   и отображает карточку проекта.

### ProjectsService

Сервис помечен декоратором `@Injectable({ providedIn: 'root' })`, поэтому
доступен во всём приложении как синглтон. Метод `getProjects()` возвращает
массив из 4 mock-объектов с полями: `id`, `title`, `description`, `imageUrl`
(плюс `category` и `tags` для оформления карточек).

## Компоненты

| Компонент               | Назначение                                    |
| ----------------------- | --------------------------------------------- |
| `HeaderComponent`       | Шапка: логотип, навигация, кнопка контакта    |
| `ProjectListComponent`  | Список проектов, получает данные из сервиса   |
| `ProjectCardComponent`  | Карточка одного проекта, данные через `@Input`|
| `AppComponent`          | Корневой макет: Hero, секции, футер          |

## Запуск

Проверено на Node.js 20.20.2.
Angular CLI устанавливается локально вместе с проектом.

```bash
npm install
npm start
```

Приложение откроется на http://localhost:4200.

Продакшен-сборка:

```bash
npm run build
```

Графические ассеты (SVG) размещены в `src/assets` и подключены через
настройки `assets` в `angular.json`.

## Публикация на GitHub

```bash
git init
git add .
git commit -m "LR3: Angular portfolio (variant 1)"
git branch -M main
git remote add origin https://github.com/<username>/portfolio-angular.git
git push -u origin main
```
