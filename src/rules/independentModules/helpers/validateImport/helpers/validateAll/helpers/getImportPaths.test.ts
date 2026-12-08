import path from "path";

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
    resolve: string;
    projectRootWithBaseUrl: string;
    expected: { importPath: string; pathAlias: boolean }[];
  }>([
    {
      importPath: "@hg/bob-store",
      resolve: "C:/Users/project/libs/shared/util/hg-bob-store/src/index.ts",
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
      resolve: "",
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
      resolve: "",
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
      resolve: "C:/Users/project/src/rules2/independentModules",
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
      resolve: "C:/Users/project/src/rules/independentModules",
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
      resolve: "",
      paths: {
        "@/*": ["./src/*"],
      },
      projectRootWithBaseUrl: "C:/Users/project",
      expected: [{ importPath: "@clerk/nextjs", pathAlias: false }],
    },

    {
      importPath: "@datasrc/file",
      resolve: "C:/datasrc",
      paths: {
        "@datasrc/*": ["../../datasrc/*"],
      },
      projectRootWithBaseUrl: "C:/Users/project",
      expected: [{ importPath: "C:/datasrc/file.html", pathAlias: true }],
    },

    {
      importPath: "@/components/hello",
      resolve: "C:/Users/project/src",
      paths: {
        "@/*": ["./src/*"],
      },
      projectRootWithBaseUrl: "C:/Users/project",
      expected: [{ importPath: "src/components/hello.html", pathAlias: true }],
    },
    {
      importPath: "@/app/start-app",
      resolve: "/app/src",
      paths: {
        "@/*": ["src/*"],
      },
      projectRootWithBaseUrl: "/app",
      expected: [{ importPath: "src/app/start-app.html", pathAlias: true }],
    },
  ])(
    "Should return correct value for %o",
    ({ importPath, paths, projectRootWithBaseUrl, resolve, expected }) => {
      jest.spyOn(path, "resolve").mockImplementation(() => resolve);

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
