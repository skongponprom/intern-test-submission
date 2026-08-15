# System Flowchart: Project Access Control

```mermaid
flowchart TD
    Start([User Login]) --> Auth{Check Role}
    
    Auth -->|Admin| AdminPanel[Admin Dashboard /admin]
    Auth -->|Employee| EmpPanel[Employee Dashboard /employee]

    AdminPanel --> A1[Create New Task]
    AdminPanel --> A2[Assign Task to Employee]
    AdminPanel --> A3[View All Tasks]

    EmpPanel --> E1[Fetch Tasks where assigned_to == CurrentUserID]
    EmpPanel --> E2{Update Task Status}
    
    E2 -->|Authorized| E3[Change Status To Do -> Done]
    E2 -->|Unauthorized| E4[Reject Request 403 Forbidden]
    