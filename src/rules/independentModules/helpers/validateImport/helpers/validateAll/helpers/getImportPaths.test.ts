import { getImportPaths } from "rules/independentModules/helpers/validateImport/helpers/validateAll/helpers/getImportPaths";
import { Paths } from "rules/independentModules/independentModules.types";

jest.mock("fs", () => {
  const actualFs = jest.requireActual<typeof import("fs")>("fs");

  return {
    ...actualFs,
    existsSync: jest.fn((filePath: import("fs").PathLike) => {
      if (
        filePath ===
        "C:/Users/project/src/rules2/independentModules/independentModules.html"
      ) {
        return false;
      }

      return true;
    }),
  };
});

describe("getImportPaths", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  beforeEach(() => {
    jest.clearAllMocks();
  });
  test.each<{
    importPath: string;
    paths?: Paths;
    projectRootWithBaseUrl: string;
    expected: { importPath: string; pathAlias: boolean }[];
  }>([
    {
      importPath: "@hg/bob-store",
      paths: {
        "@hg/bob": ["libs/shared/ui/hg-bob/src/index.ts"],
        "@hg/bob-store": ["libs/shared/util/hg-bob-store/src/index.ts"],
      },
      projectRootWithBaseUrl: "C:/Users/project",
      expected: [
        {
          importPath: "libs/shared/util/hg-bob-store/src/index.ts.html",
          pathAlias: true,
        },
      ],
    },
    {
      importPath: "src/rules/independentModules/independentModules",
      paths: undefined,
      projectRootWithBaseUrl: "C:/Users/project",
      expected: [
        {
          importPath: "src/rules/independentModules/independentModules",
          pathAlias: false,
        },
      ],
    },
    {
      importPath: "src/rules/independentModules/independentModules",
      paths: {},
      projectRootWithBaseUrl: "C:/Users/project",
      expected: [
        {
          importPath: "src/rules/independentModules/independentModules",
          pathAlias: false,
        },
      ],
    },
    {
      importPath: "@independentModules/independentModules",
      paths: {
        "@independentModules/*": ["src/rules2/independentModules/*"],
      },
      projectRootWithBaseUrl: "C:/Users/project",
      expected: [
        {
          importPath:
            "src/rules2/independentModules/independentModules/index.html",
          pathAlias: true,
        },
      ],
    },
    {
      importPath: "independentModules/independentModules",
      paths: {
        "independentModules/*": ["src/rules/independentModules/*"],
      },
      projectRootWithBaseUrl: "C:/Users/project",
      expected: [
        {
          importPath: "src/rules/independentModules/independentModules.html",
          pathAlias: true,
        },
      ],
    },

    {
      importPath: "@clerk/nextjs",
      paths: {
        "@/*": ["./src/*"],
      },
      projectRootWithBaseUrl: "C:/Users/project",
      expected: [{ importPath: "@clerk/nextjs", pathAlias: false }],
    },

    {
      importPath: "@datasrc/file",
      paths: {
        "@datasrc/*": ["../../datasrc/*"],
      },
      projectRootWithBaseUrl: "C:/Users/project",
      expected: [{ importPath: "C:/datasrc/file.html", pathAlias: true }],
    },

    {
      importPath: "@/components/hello",
      paths: {
        "@/*": ["./src/*"],
      },
      projectRootWithBaseUrl: "C:/Users/project",
      expected: [{ importPath: "src/components/hello.html", pathAlias: true }],
    },
    {
      importPath: "@/app/start-app",
      paths: {
        "@/*": ["src/*"],
      },
      projectRootWithBaseUrl: "/app",
      expected: [{ importPath: "src/app/start-app.html", pathAlias: true }],
    },
  ])(
    "Should return correct value for %o",
    ({ importPath, paths, projectRootWithBaseUrl, expected }) => {
      expect(
        getImportPaths({
          importPath,
          paths,
          projectRootWithBaseUrl,
        }),
      ).toEqual(expected);
      jest.clearAllMocks();
    },
  );
});
