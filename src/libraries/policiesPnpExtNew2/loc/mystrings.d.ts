declare interface IPoliciesPnpExtNew2LibraryStrings {
  PropertyPaneDescription: string;
  BasicGroupName: string;
  DescriptionFieldLabel: string;
  CustomQueryModifier: {
      GroupName:string;
      PrefixLabel:string;
      PrefixDescription:string;
      PrefixPlaceholder:string;
      SuffixLabel:string;
      SuffixDescription:string;
      SuffixPlaceholder:string;
  }
}

declare module 'PoliciesPnpExtNew2LibraryStrings' {
  const strings: IPoliciesPnpExtNew2LibraryStrings;
  export = strings;
}
