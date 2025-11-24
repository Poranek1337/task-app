# Specyfikacja: Prosta Aplikacja Zadań

# **Specyfikacja Techniczna: Prosta Aplikacja Zadań**

## **1. Przegląd Projektu**

### **1.1 Cel Aplikacji**

Stworzenie prostej, intuicyjnej aplikacji do zarządzania zadaniami osobistymi, która pozwala użytkownikom efektywnie organizować swoje obowiązki.

### **1.2 Zakres Funkcjonalności**

- Dodawanie nowych zadań
- Oznaczanie zadań jako zrealizowane
- Edytowanie istniejących zadań
- Usuwanie zadań (z ograniczeniami)
- Przegląd listy zadań

---

## **2. Wymagania Funkcjonalne**

### **2.1 Dodawanie Zadań**

- **RF-01**: System musi umożliwiać dodanie nowego zadania z tytułem
- **RF-02**: Tytuł zadania może zawierać maksymalnie 200 znaków
- **RF-03**: System automatycznie przypisuje status "Do zrobienia" nowemu zadaniu

### **2.2 Oznaczanie jako Zrealizowane**

- **RF-04**: Użytkownik może oznaczyć zadanie jako "Zrealizowane"
- **RF-05**: Zmiana statusu na "Zrealizowane" musi być nieodwracalna
- **RF-06**: Zrealizowane zadania wyświetlają się z wizualnym oznaczeniem

### **2.3 Edytowanie Zadań**

- **RF-07**: System umożliwia edycję tytułu zadania o statusie "Do zrobienia"
- **RF-08**: Zrealizowane zadania nie mogą być edytowane

### **2.4 Usuwanie Zadań**

- **RF-09**: Użytkownik może usunąć zadanie o statusie "Do zrobienia"
- **RF-10**: **Zrealizowane zadania nie mogą być usunięte** (reguła biznesowa)
- **RF-11**: System wymaga potwierdzenia przed usunięciem zadania

---

## **3. Wymagania Niefunkcjonalne**

### **3.1 Użyteczność**

- **RNF-01**: Interfejs musi być intuicyjny i prosty w obsłudze
- **RNF-02**: Czas reakcji na akcje użytkownika < 1 sekundy

### **3.2 Niezawodność**

- **RNF-03**: System musi zachować dane zadań między sesjami
- **RNF-04**: Implementacja mechanizmu walidacji danych wejściowych

### **3.3 Wydajność i Skalowalność**

- **RNF-05**: Aplikacja musi obsługiwać jednocześnie **do 30 użytkowników**
- **RNF-06**: System musi zachować responsywność przy maksymalnym obciążeniu
- **RNF-07**: Optymalizacja pod kątem urządzeń mobilnych i desktopowych

---

## **4. Aktorzy Systemu**

```mermaid
sequenceDiagram
    actor User as "Użytkownik Aplikacji"
    participant System as "System Zadań"

    User ->> System: Wprowadza tytuł zadania
    User ->> System: Edytuje zadania i ich stan
    User ->> System: Usuwa Zadania
    System -->> User: Wyświetla zadanie na liście

```

### **4.1 Główny Aktor**

**Użytkownik Aplikacji**

- *Opis*: Osoba korzystająca z aplikacji do zarządzania swoimi zadaniami
- *Uprawnienia*: Pełny dostęp do wszystkich funkcji aplikacji
- *Cele*: Efektywne zarządzanie listą zadań osobistych

---

## **5. Przypadki Użycia**

### **UC-01: Dodanie Nowego Zadania**

- **Aktor**: Użytkownik Aplikacji
- **Warunki początkowe**: Aplikacja jest uruchomiona
- **Scenariusz główny**:
    1. Użytkownik wprowadza tytuł zadania
    2. Użytkownik zatwierdza dodanie zadania
    3. System dodaje zadanie ze statusem "Do zrobienia"
    4. System wyświetla zadanie na liście

### **UC-02: Oznaczenie Zadania jako Zrealizowane**

- **Aktor**: Użytkownik Aplikacji
- **Warunki początkowe**: Zadanie o statusie "Do zrobienia" istnieje
- **Scenariusz główny**:
    1. Użytkownik wybiera zadanie do oznaczenia
    2. Użytkownik aktywuje funkcję "Oznacz jako zrealizowane"
    3. System zmienia status zadania na "Zrealizowane"
    4. System aktualizuje wizualne oznaczenie zadania

### **UC-03: Edycja Zadania**

- **Aktor**: Użytkownik Aplikacji
- **Warunki początkowe**: Zadanie o statusie "Do zrobienia" istnieje
- **Scenariusz główny**:
    1. Użytkownik wybiera zadanie do edycji
    2. System wyświetla formularz edycji
    3. Użytkownik modyfikuje tytuł zadania
    4. System waliduje i zapisuje zmiany

### **UC-04: Usunięcie Zadania**

- **Aktor**: Użytkownik Aplikacji
- **Warunki początkowe**: Zadanie o statusie "Do zrobienia" istnieje
- **Scenariusz główny**:
    1. Użytkownik wybiera zadanie do usunięcia
    2. System wyświetla komunikat potwierdzenia
    3. Użytkownik potwierdza usunięcie
    4. System usuwa zadanie z listy

---

## **6. Architektura Systemu**

### **6.1 Diagram Klas**

```mermaid
classDiagram
    direction TB

    class Task {
      +id: UUID
      +title: string
      +status: TaskStatus
      +createdAt: Date
      +completedAt: Date?
      +markCompleted(): void
      +rename(title: string): void
    }

    class TaskStatus {
      <<enumeration>>
      Do_zrobienia
      Zrealizowane
    }

    class TaskRepository {
      <<interface>>
      +add(task: Task): void
      +getById(id: UUID): Task?
      +getAll(): List~Task~
      +update(task: Task): void
      +remove(id: UUID): void
    }

    class InMemoryTaskRepository {
      -storage: Map~UUID, Task~
    }

    class Command {
      <<interface>>
      +execute(): void
    }

    class AddTaskCommand {
      -title: string
      -repo: TaskRepository
      +execute(): void
    }

    class CompleteTaskCommand {
      -taskId: UUID
      -repo: TaskRepository
      +execute(): void
    }

    class EditTaskCommand {
      -taskId: UUID
      -newTitle: string
      -repo: TaskRepository
      +execute(): void
    }

    class DeleteTaskCommand {
      -taskId: UUID
      -repo: TaskRepository
      +execute(): void
    }

    class TaskService {
      +addTask(title: string): UUID
      +completeTask(id: UUID): void
      +editTask(id: UUID, title: string): void
      +deleteTask(id: UUID): void
      +listTasks(): List~Task~
    }

    class Observer {
      <<interface>>
      +update(tasks: List~Task~): void
    }

    class Subject {
      <<interface>>
      +attach(o: Observer): void
      +detach(o: Observer): void
      +notify(): void
    }

    class TaskListView {
      +update(tasks: List~Task~): void
    }

    %% Relationships
    Task --> TaskStatus

    InMemoryTaskRepository ..|> TaskRepository
    TaskService --> TaskRepository

    AddTaskCommand ..|> Command
    CompleteTaskCommand ..|> Command
    EditTaskCommand ..|> Command
    DeleteTaskCommand ..|> Command

    AddTaskCommand --> TaskRepository
    CompleteTaskCommand --> TaskRepository
    EditTaskCommand --> TaskRepository
    DeleteTaskCommand --> TaskRepository

    TaskService --> AddTaskCommand
    TaskService --> CompleteTaskCommand
    TaskService --> EditTaskCommand
    TaskService --> DeleteTaskCommand

    Subject <|.. TaskService : implements
    Observer <|.. TaskListView
    TaskService --> Observer : notifies
```

### **6.2 Wzorce Projektowe**

- **Repository Pattern**: Dla zarządzania danymi zadań
- **Command Pattern**: Dla operacji na zadaniach
- **Observer Pattern**: Dla aktualizacji interfejsu

---

## **7. Definicja Gotowości (Definition of Done)**

Zadanie/funkcjonalność jest uznawana za ukończoną gdy:

**Kod jest napisany** i spełnia wymagania

**Testy jednostkowe** są napisane i przechodzą

**Testy integracyjne** są wykonane pomyślnie

**Code review** został przeprowadzony

**Dokumentacja** jest zaktualizowana

**Testy akceptacyjne** przechodzą pomyślnie

**Performance** spełnia wymagania niefunkcjonalne

---

## **8. Ryzyka i Ograniczenia**

### **8.1 Zidentyfikowane Ryzyka**

- **Utrata danych**: Brak mechanizmu backup
- **Problemy wydajnościowe**: Przy dużej liczbie zadań
- **Błędy walidacji**: Nieprawidłowe dane wejściowe

### **8.2 Mitigation Strategy**

- Implementacja local storage/persistent storage
- Optymalizacja renderowania listy zadań
- Comprehensywna walidacja input

---