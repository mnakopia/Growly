/* Growly — MS SQL Server schema (SQL Server 2019+). Run once on an empty database. */
SET NOCOUNT ON;

CREATE TABLE dbo.Families (
    Id          NVARCHAR(40)  NOT NULL CONSTRAINT PK_Families PRIMARY KEY,
    CreatedAt   DATETIME2(0)  NOT NULL CONSTRAINT DF_Families_CreatedAt DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.Accounts (
    Id          NVARCHAR(40)  NOT NULL CONSTRAINT PK_Accounts PRIMARY KEY,
    Email       NVARCHAR(256) NOT NULL,
    Name        NVARCHAR(100) NOT NULL,
    PwHash      VARBINARY(32) NOT NULL,
    PwSalt      VARBINARY(16) NOT NULL,
    FamilyId    NVARCHAR(40)  NOT NULL CONSTRAINT FK_Accounts_Families REFERENCES dbo.Families(Id),
    Role        VARCHAR(12)   NOT NULL CONSTRAINT CK_Accounts_Role CHECK (Role IN ('parent','caregiver')),
    CreatedAt   DATETIME2(0)  NOT NULL CONSTRAINT DF_Accounts_CreatedAt DEFAULT SYSUTCDATETIME()
);
CREATE UNIQUE INDEX UX_Accounts_Email ON dbo.Accounts(Email);
CREATE INDEX IX_Accounts_Family ON dbo.Accounts(FamilyId);

CREATE TABLE dbo.Invites (
    Id          NVARCHAR(40)  NOT NULL CONSTRAINT PK_Invites PRIMARY KEY,
    FamilyId    NVARCHAR(40)  NOT NULL CONSTRAINT FK_Invites_Families REFERENCES dbo.Families(Id),
    Email       NVARCHAR(256) NULL,
    Role        VARCHAR(12)   NOT NULL CONSTRAINT CK_Invites_Role CHECK (Role IN ('parent','caregiver')),
    Token       NVARCHAR(64)  NOT NULL,
    ExpiresOn   DATE          NOT NULL,
    UsedAt      DATETIME2(0)  NULL
);
CREATE UNIQUE INDEX UX_Invites_Token ON dbo.Invites(Token);

CREATE TABLE dbo.Children (
    Id          NVARCHAR(40)  NOT NULL CONSTRAINT PK_Children PRIMARY KEY,
    FamilyId    NVARCHAR(40)  NOT NULL CONSTRAINT FK_Children_Families REFERENCES dbo.Families(Id),
    Name        NVARCHAR(100) NOT NULL,
    Dob         DATE          NOT NULL,
    Sex         VARCHAR(10)   NULL CONSTRAINT CK_Children_Sex CHECK (Sex IN ('male','female')),
    CustomJson  NVARCHAR(MAX) NULL      -- per-child custom nutrient goals
);
CREATE INDEX IX_Children_Family ON dbo.Children(FamilyId);

CREATE TABLE dbo.Weights (
    Id          NVARCHAR(40)  NOT NULL CONSTRAINT PK_Weights PRIMARY KEY,
    ChildId     NVARCHAR(40)  NOT NULL CONSTRAINT FK_Weights_Children REFERENCES dbo.Children(Id) ON DELETE CASCADE,
    [Date]      DATE          NOT NULL,
    [Time]      VARCHAR(5)    NULL,
    Kg          DECIMAL(5,2)  NOT NULL CONSTRAINT CK_Weights_Kg CHECK (Kg > 0 AND Kg < 60),
    CreatedBy   NVARCHAR(100) NULL
);
CREATE INDEX IX_Weights_Child ON dbo.Weights(ChildId, [Date]);

CREATE TABLE dbo.Meals (
    Id          NVARCHAR(40)  NOT NULL CONSTRAINT PK_Meals PRIMARY KEY,
    ChildId     NVARCHAR(40)  NOT NULL CONSTRAINT FK_Meals_Children REFERENCES dbo.Children(Id) ON DELETE CASCADE,
    [Date]      DATE          NOT NULL,
    Slot        VARCHAR(12)   NOT NULL,          -- breakfast, snackam, lunch, snackpm, dinner, milk
    Mode        VARCHAR(12)   NOT NULL CONSTRAINT DF_Meals_Mode DEFAULT 'weighed',
    Batch       DECIMAL(8,1)  NULL,              -- puree: total batch grams
    Eaten       DECIMAL(8,1)  NULL,              -- puree: grams eaten
    CreatedBy   NVARCHAR(100) NULL,
    UpdatedBy   NVARCHAR(100) NULL
);
CREATE INDEX IX_Meals_ChildDate ON dbo.Meals(ChildId, [Date]);

CREATE TABLE dbo.MealItems (
    Id          INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_MealItems PRIMARY KEY,
    MealId      NVARCHAR(40)  NOT NULL CONSTRAINT FK_MealItems_Meals REFERENCES dbo.Meals(Id) ON DELETE CASCADE,
    ProductId   NVARCHAR(60)  NOT NULL,
    Grams       DECIMAL(8,1)  NULL,              -- NULL = quantity unknown (not counted)
    SortOrder   INT           NOT NULL CONSTRAINT DF_MealItems_Sort DEFAULT 0
);
CREATE INDEX IX_MealItems_Meal ON dbo.MealItems(MealId);

CREATE TABLE dbo.Tastes (
    Id          NVARCHAR(40)  NOT NULL CONSTRAINT PK_Tastes PRIMARY KEY,
    ChildId     NVARCHAR(40)  NOT NULL CONSTRAINT FK_Tastes_Children REFERENCES dbo.Children(Id) ON DELETE CASCADE,
    ProductId   NVARCHAR(60)  NOT NULL,
    [Date]      DATE          NOT NULL,
    Texture     VARCHAR(12)   NOT NULL,
    Reaction    VARCHAR(12)   NOT NULL CONSTRAINT CK_Tastes_Reaction CHECK (Reaction IN ('liked','curious','neutral','refused')),
    Allergy     VARCHAR(8)    NOT NULL CONSTRAINT DF_Tastes_Allergy DEFAULT 'unknown',   -- none | yes | unknown
    Notes       NVARCHAR(1000) NULL,
    CreatedBy   NVARCHAR(100) NULL,
    UpdatedBy   NVARCHAR(100) NULL
);
CREATE INDEX IX_Tastes_Child ON dbo.Tastes(ChildId, [Date]);

CREATE TABLE dbo.TasteSymptoms (
    TasteId     NVARCHAR(40)  NOT NULL CONSTRAINT FK_TasteSymptoms_Tastes REFERENCES dbo.Tastes(Id) ON DELETE CASCADE,
    Symptom     VARCHAR(24)   NOT NULL,
    CONSTRAINT PK_TasteSymptoms PRIMARY KEY (TasteId, Symptom)
);

/* Admin-managed catalog. The built-in catalog ships with the frontend; this table holds
   admin additions (Kind='added'), edits to built-in products (Kind='override') and removals (Kind='deleted'). */
CREATE TABLE dbo.Products (
    Id            NVARCHAR(60)  NOT NULL CONSTRAINT PK_Products PRIMARY KEY,
    Kind          VARCHAR(10)   NOT NULL CONSTRAINT CK_Products_Kind CHECK (Kind IN ('added','override','deleted')),
    Cat           VARCHAR(12)   NULL,
    NameKa        NVARCHAR(200) NULL,
    NameEn        NVARCHAR(200) NULL,
    Photo         NVARCHAR(MAX) NULL,            -- data URI or URL
    NutrientsJson NVARCHAR(MAX) NULL,            -- 26 nutrient values per 100 g
    MetaJson      NVARCHAR(MAX) NULL,            -- fat %, added sugar flag, mercury category, notes ...
    UpdatedAt     DATETIME2(0)  NOT NULL CONSTRAINT DF_Products_UpdatedAt DEFAULT SYSUTCDATETIME()
);

CREATE TABLE dbo.Recipes (
    Id          NVARCHAR(40)  NOT NULL CONSTRAINT PK_Recipes PRIMARY KEY,
    NameKa      NVARCHAR(200) NOT NULL,
    NameEn      NVARCHAR(200) NULL,
    MinAge      TINYINT       NOT NULL CONSTRAINT DF_Recipes_MinAge DEFAULT 6,
    StepsKa     NVARCHAR(MAX) NULL,
    StepsEn     NVARCHAR(MAX) NULL,
    NoteKa      NVARCHAR(1000) NULL,
    NoteEn      NVARCHAR(1000) NULL,
    Photo       NVARCHAR(MAX) NULL
);

CREATE TABLE dbo.RecipeItems (
    Id          INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_RecipeItems PRIMARY KEY,
    RecipeId    NVARCHAR(40)  NOT NULL CONSTRAINT FK_RecipeItems_Recipes REFERENCES dbo.Recipes(Id) ON DELETE CASCADE,
    ProductId   NVARCHAR(60)  NOT NULL,
    Grams       DECIMAL(8,1)  NOT NULL,
    SortOrder   INT           NOT NULL CONSTRAINT DF_RecipeItems_Sort DEFAULT 0
);
CREATE INDEX IX_RecipeItems_Recipe ON dbo.RecipeItems(RecipeId);
